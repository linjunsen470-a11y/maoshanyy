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
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', phone: '', content: '' });
  };

  if (isSubmitted) {
    return (
      <div
        ref={ref}
        className={`bg-white rounded-2xl p-6 lg:p-8 shadow-lg text-center transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="w-16 h-16 bg-[#E8F0E9] rounded-full flex items-center justify-center mx-auto mb-4">
          <Send className="w-8 h-8 text-[#2D5A45]" />
        </div>
        <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">
          提交成功
        </h3>
        <p className="text-[#6B6B6B]">
          我们会尽快与您联系，感谢您的咨询！
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={`bg-white rounded-2xl p-6 lg:p-8 shadow-lg transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <h3 className="text-xl font-semibold text-[#1A1A1A] mb-6">
        填写咨询信息
      </h3>
      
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
          className="w-full bg-[#2D5A45] hover:bg-[#234a38] text-white"
        >
          {isSubmitting ? '提交中...' : '提交咨询'}
          <Send className="ml-2 w-4 h-4" />
        </Button>
        
        <p className="text-xs text-[#6B6B6B] text-center">
          提交后我们会尽快与您联系
        </p>
      </div>
    </form>
  );
}
