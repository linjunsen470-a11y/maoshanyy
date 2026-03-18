import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Upload, Download, Image as ImageIcon, Loader2 } from "lucide-react";

interface ImageInfo {
  file: File;
  preview: string;
  size: number;
  width: number;
  height: number;
}

interface CompressedImage extends ImageInfo {
  blob: Blob;
}

export function ImageCompressor() {
  const [originalImage, setOriginalImage] = useState<ImageInfo | null>(null);
  const [compressedImage, setCompressedImage] = useState<CompressedImage | null>(
    null
  );
  const [quality, setQuality] = useState<number>(0.8);
  const [maxWidth, setMaxWidth] = useState<number>(1920);
  const [maxHeight, setMaxHeight] = useState<number>(1920);
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("请选择图片文件");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setOriginalImage({
          file,
          preview: e.target?.result as string,
          size: file.size,
          width: img.width,
          height: img.height,
        });
        setCompressedImage(null);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const compressImage = useCallback(async () => {
    if (!originalImage) return;

    setIsCompressing(true);

    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        throw new Error("无法获取 canvas 上下文");
      }

      // 计算缩放后的尺寸
      let width = originalImage.width;
      let height = originalImage.height;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }

      canvas.width = width;
      canvas.height = height;

      // 绘制图片
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("图片加载失败"));
        img.src = originalImage.preview;
      });

      ctx.drawImage(img, 0, 0, width, height);

      // 压缩图片
      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            }
          },
          "image/jpeg",
          quality
        );
      });

      const compressedUrl = URL.createObjectURL(blob);

      setCompressedImage({
        file: new File([blob], `compressed_${originalImage.file.name}`, {
          type: "image/jpeg",
        }),
        preview: compressedUrl,
        size: blob.size,
        width,
        height,
        blob,
      });
    } catch (error) {
      console.error("压缩失败:", error);
      alert("图片压缩失败，请重试");
    } finally {
      setIsCompressing(false);
    }
  }, [originalImage, quality, maxWidth, maxHeight]);

  const downloadImage = useCallback(() => {
    if (!compressedImage) return;

    const link = document.createElement("a");
    link.href = compressedImage.preview;
    link.download = `compressed_${originalImage?.file.name || "image.jpg"}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [compressedImage, originalImage]);

  const reset = useCallback(() => {
    setOriginalImage(null);
    setCompressedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ImageIcon className="w-6 h-6" />
          图片压缩工具
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 上传区域 */}
        {!originalImage && (
          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
          >
            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-2">
              点击或拖拽图片到此处上传
            </p>
            <p className="text-sm text-muted-foreground">
              支持 JPG、PNG、WEBP 等格式
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleFileSelect(file);
                }
              }}
              className="hidden"
            />
          </div>
        )}

        {/* 图片预览和设置 */}
        {originalImage && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* 原图 */}
            <div className="space-y-2">
              <Label>原图</Label>
              <div className="border rounded-lg overflow-hidden bg-muted">
                <img
                  src={originalImage.preview}
                  alt="原图"
                  className="w-full h-auto max-h-[400px] object-contain"
                />
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>尺寸：{originalImage.width} × {originalImage.height} px</p>
                <p>大小：{formatFileSize(originalImage.size)}</p>
              </div>
            </div>

            {/* 压缩后预览 */}
            <div className="space-y-2">
              <Label>压缩后</Label>
              <div className="border rounded-lg overflow-hidden bg-muted min-h-[200px] flex items-center justify-center">
                {compressedImage ? (
                  <img
                    src={compressedImage.preview}
                    alt="压缩后"
                    className="w-full h-auto max-h-[400px] object-contain"
                  />
                ) : (
                  <p className="text-muted-foreground">点击"开始压缩"预览效果</p>
                )}
              </div>
              {compressedImage && (
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>尺寸：{compressedImage.width} × {compressedImage.height} px</p>
                  <p>大小：{formatFileSize(compressedImage.size)}</p>
                  <p className="text-green-600">
                    压缩率：{((1 - compressedImage.size / originalImage.size) * 100).toFixed(1)}%
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 压缩设置 */}
        {originalImage && (
          <div className="space-y-4 p-4 bg-muted rounded-lg">
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>质量：{(quality * 100).toFixed(0)}%</Label>
              </div>
              <Slider
                value={[quality * 100]}
                min={1}
                max={100}
                step={1}
                onValueChange={([v]) => setQuality(v / 100)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>最大宽度 (px)</Label>
                <Input
                  type="number"
                  value={maxWidth}
                  onChange={(e) => setMaxWidth(Number(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label>最大高度 (px)</Label>
                <Input
                  type="number"
                  value={maxHeight}
                  onChange={(e) => setMaxHeight(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                onClick={compressImage}
                disabled={isCompressing}
                className="flex-1"
              >
                {isCompressing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {isCompressing ? "压缩中..." : "开始压缩"}
              </Button>

              {compressedImage && (
                <Button onClick={downloadImage} variant="default">
                  <Download className="w-4 h-4 mr-2" />
                  下载
                </Button>
              )}

              <Button onClick={reset} variant="outline">
                重新选择
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
