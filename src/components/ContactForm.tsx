import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import { Provider } from "@/types/provider";
import { Loader2 } from "lucide-react";

interface ContactFormProps {
  provider: Provider;
  onSuccess?: () => void;
}

export const ContactForm = ({ provider, onSuccess }: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.clientName.trim()) {
      newErrors.clientName = "Name is required";
    }

    if (!formData.clientEmail.trim()) {
      newErrors.clientEmail = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.clientEmail)) {
      newErrors.clientEmail = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // EmailJS configuration
      // Note: In production, these should be environment variables
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
      const userId = import.meta.env.VITE_EMAILJS_USER_ID || "YOUR_USER_ID";

      const templateParams = {
        service_provider_name: provider.name,
        provider_email: provider.contactEmail,
        provider_job: provider.jobTypes.join(", "),
        provider_id: provider.id,
        client_name: formData.clientName,
        client_email: formData.clientEmail,
        client_phone: formData.clientPhone || "Not provided",
        message: formData.message,
      };

      await emailjs.send(serviceId, templateId, templateParams, userId);

      toast({
        title: "Message sent successfully!",
        description: `Your message has been sent to ${provider.name}. They will contact you soon.`,
      });

      // Reset form
      setFormData({
        clientName: "",
        clientEmail: "",
        clientPhone: "",
        message: "",
      });

      onSuccess?.();
    } catch (error) {
      console.error("EmailJS error:", error);
      toast({
        title: "Failed to send message",
        description: "Please try again or contact the provider directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="clientName">Your Name *</Label>
        <Input
          id="clientName"
          type="text"
          value={formData.clientName}
          onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
          className={errors.clientName ? "border-destructive" : ""}
          aria-describedby={errors.clientName ? "clientName-error" : undefined}
          aria-invalid={!!errors.clientName}
        />
        {errors.clientName && (
          <p id="clientName-error" className="text-sm text-destructive mt-1">
            {errors.clientName}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="clientEmail">Your Email *</Label>
        <Input
          id="clientEmail"
          type="email"
          value={formData.clientEmail}
          onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
          className={errors.clientEmail ? "border-destructive" : ""}
          aria-describedby={errors.clientEmail ? "clientEmail-error" : undefined}
          aria-invalid={!!errors.clientEmail}
        />
        {errors.clientEmail && (
          <p id="clientEmail-error" className="text-sm text-destructive mt-1">
            {errors.clientEmail}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="clientPhone">Your Phone (optional)</Label>
        <Input
          id="clientPhone"
          type="tel"
          value={formData.clientPhone}
          onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
        />
      </div>

      <div>
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell the provider about your requirements..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={errors.message ? "border-destructive" : ""}
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p id="message-error" className="text-sm text-destructive mt-1">
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Your contact information will be shared with the provider
      </p>
    </form>
  );
};
