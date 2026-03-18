import { ImageCompressor } from "@/components/ImageCompressor";

export default function ImageTools() {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">图片工具</h1>
      <ImageCompressor />
    </div>
  );
}
