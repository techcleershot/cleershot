"use client"
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { submitLead } from "@/lib/lead";

const serviceOptions = [
  { id: "performance", label: "Performance Marketing" },
  { id: "content", label: "Content Marketing" },
  { id: "media", label: "Media Planning & Optimization" },
  { id: "brand", label: "Brand & Creative Strategy" },
  { id: "web", label: "Web & Landing Page Design" },
  { id: "social", label: "Social Media Management" },
  { id: "fcm", label: "Fractional CMO Services" },
  { id: "training", label: "Training & Workshops" }
];

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  website: z.string()
    .transform((val) => {
      if (!val) return "";
      // If it already has a protocol, return as is
      if (val.startsWith("http://") || val.startsWith("https://")) {
        return val;
      }
      // If it looks like a domain, prepend https://
      if (val.includes(".") && !val.includes(" ")) {
        return `https://${val}`;
      }
      return val;
    })
    .pipe(z.string().url("Please enter a valid domain (e.g., example.com)").optional().or(z.literal(""))),
  message: z.string().refine((val) => {
    // If message contains "I'm interested in the" (pre-populated), skip minimum length validation
    if (val.includes("I'm interested in the")) {
      return val.length > 0;
    }
    // Otherwise, require minimum 10 characters
    return val.length >= 10;
  }, "Message must be at least 10 characters")
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      website: "",
      message: ""
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleServiceChange = (serviceId: string, checked: boolean) => {
    const updatedServices = checked
      ? [...selectedServices, serviceId]
      : selectedServices.filter(s => s !== serviceId);

    setSelectedServices(updatedServices);
    setValue("services", updatedServices);
  };

  function onSubmitLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: Record<string, any> = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      company: String(fd.get("company") || ""),
      companyWebsite: String(fd.get("companyWebsite") || ""),
      services: selectedServices.join(", "),
      message: String(fd.get("message") || ""),
      referral: String(fd.get("referral") || ""),
      source: "Website",
      page: window.location.pathname,
      utm: new URLSearchParams(window.location.search).toString(),
      _honeypot: String(fd.get("_honeypot") || ""),
    };
    
    submitLead(payload).then((ok) => {
      setIsSubmitting(false);
      if (ok) {
        form.reset();
        setSelectedServices([]);
        toast({
          title: "Message received successfully!",
          description: "We'll get back to you within 2 business days.",
        });
      } else {
        toast({
          title: "Error sending message",
          description: "Please try again later or contact us directly.",
          variant: "destructive",
        });
      }
    });
  }

  return (
    <section className="py-24 bg-white dark:bg-gray-900" id="contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Get in touch</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Ready to start your growth journey? Let's discuss your needs.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Card className="bg-gray-50 dark:bg-gray-800 p-8 md:p-12">
            <form id="contact-form" onSubmit={onSubmitLead} className="space-y-8 scroll-mt-24">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    {...register("name")}
                    placeholder="Your full name"
                    className="mt-2"
                  />
                  {errors.name && (
                    <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    {...register("email")}
                    placeholder="your@email.com"
                    className="mt-2"
                  />
                  {errors.email && (
                    <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  {...register("phone")}
                  placeholder="+91 9876543210"
                  className="mt-2"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="company" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Company Name
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    {...register("company")}
                    placeholder="Your company"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="website" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Company Website
                  </Label>
                  <Input
                    id="website"
                    name="companyWebsite"
                    type="text"
                    {...register("website")}
                    placeholder="yoursite.com"
                    className="mt-2"
                  />
                  {errors.website && (
                    <p className="text-sm text-red-600 mt-1">{errors.website.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 block">
                  What do you need help with? (Select all that apply) *
                </Label>
                <div className="grid md:grid-cols-2 gap-4">
                  {serviceOptions.map((service) => (
                    <Label key={service.id} className="flex items-center space-x-3 cursor-pointer">
                      <Checkbox
                        checked={selectedServices.includes(service.id)}
                        onCheckedChange={(checked) => handleServiceChange(service.id, !!checked)}
                        className="rounded border-gray-300"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{service.label}</span>
                    </Label>
                  ))}
                </div>
                {errors.services && (
                  <p className="text-sm text-red-600 mt-2">{errors.services.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="message" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Message *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  {...register("message")}
                  rows={4}
                  placeholder="Tell us about your project, challenges, and goals..."
                  className="mt-2 resize-none"
                />
                {errors.message && (
                  <p className="text-sm text-red-600 mt-1">{errors.message.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="referral" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  How did you hear about us? (Optional)
                </Label>
                <Select onValueChange={(value) => setValue("referral", value)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Choose an option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="search">Google/Search</SelectItem>
                    <SelectItem value="social">Social media</SelectItem>
                    <SelectItem value="referral">Referral</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="event">Event/Conference</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <input type="hidden" name="referral" {...register("referral")} />
              </div>

              {/* Honeypot field for spam protection */}
              <input type="text" name="_honeypot" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
              
              <Button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 text-lg font-semibold transform hover:scale-105 transition-all"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}