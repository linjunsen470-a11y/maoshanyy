import { useState, useRef } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function ContactForm() {
  const { ref, isVisible } = useScrollAnimation();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    content: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', phone: '', content: '' });
  };

  if (isSubmitted) {
    return (
      <div
        ref={ref}
        className={`rounded-[1.75rem] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,252,247,0.96)] p-6 text-center shadow-[0_18px_50px_rgba(0,0,0,0.14)] transition-all duration-700 lg:p-8 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F0E9]">
          <Send className="h-8 w-8 text-[#2D5A45]" />
        </div>
        <h3 className="text-xl font-semibold text-[#1A1A1A]">提交成功</h3>
        <p className="mt-2 text-[#6B6B6B]">工作人员将尽快与您联系，您也可直接来电咨询。</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={`rounded-[1.75rem] border border-[rgba(255,255,255,0.16)] bg-[rgba(255,252,247,0.96)] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.14)] transition-all duration-700 lg:p-8 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="mb-3 inline-flex rounded-full bg-[#f0ebe2] px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#6b6b60]">
        留下联系方式
      </div>
      <h3 className="mb-6 text-xl font-semibold text-[#1A1A1A]">联系方式</h3>

      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-[#1A1A1A]">
            姓名 <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="请输入您的姓名"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="phone" className="text-[#1A1A1A]">
            电话 <span className="text-red-500">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="请输入您的联系电话"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="content" className="text-[#1A1A1A]">
            咨询内容
          </Label>
          <Textarea
            id="content"
            placeholder="请输入您想咨询的内容（选填）"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            rows={4}
            className="mt-1"
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-full bg-[#244634] text-white hover:bg-[#1c3729]"
        >
          {isSubmitting ? '提交中...' : '提交信息'}
          <Send className="ml-2 h-4 w-4" />
        </Button>

        <p className="text-center text-xs text-[#6B6B6B]">提交后工作人员将尽快与您联系</p>
      </div>
    </form>
  );
}
