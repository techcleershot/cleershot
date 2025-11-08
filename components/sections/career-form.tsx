"use client"
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const careerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  experience: z.string().min(1, "Please select your experience level"),
  area: z.string().min(1, "Please select an area of interest"),
  portfolio: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  message: z.string().min(20, "Please tell us more about yourself (minimum 20 characters)")
});

type CareerFormData = z.infer<typeof careerSchema>;

const experienceLevels = [
  { value: "junior", label: "0-2 years (Junior)" },
  { value: "mid", label: "3-5 years (Mid-level)" },
  { value: "senior", label: "5+ years (Senior)" },
  { value: "lead", label: "8+ years (Lead/Principal)" }
];

const areaOptions = [
  { value: "marketing", label: "Digital Marketing" },
  { value: "creative", label: "Creative Strategy" },
  { value: "ai", label: "AI Training" },
  { value: "analytics", label: "Analytics" },
  { value: "content", label: "Content Strategy" },
  { value: "operations", label: "Operations" }
];

export default function CareerForm() {
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<CareerFormData>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      experience: "",
      area: "",
      portfolio: "",
      message: ""
    }
  });

  const careerMutation = useMutation({
    mutationFn: (data: CareerFormData) => apiRequest("POST", "/api/careers", data),
    onSuccess: () => {
      toast({
        title: "Application submitted successfully!",
        description: "We'll review your application and get back to you within a week.",
      });
      reset();
    },
    onError: () => {
      toast({
        title: "Error submitting application",
        description: "Please try again later or email us directly.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: CareerFormData) => {
    careerMutation.mutate(data);
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Join our team</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">Ready to shape the future of marketing and AI? We'd love to hear from you.</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Card className="bg-white dark:bg-gray-900 p-8 md:p-12 shadow-lg">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="career-name" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Full Name *
                  </Label>
                  <Input
                    id="career-name"
                    {...register("name")}
                    placeholder="Your name"
                    className="mt-2"
                  />
                  {errors.name && (
                    <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="career-email" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Email *
                  </Label>
                  <Input
                    id="career-email"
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
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="career-phone" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Phone
                  </Label>
                  <Input
                    id="career-phone"
                    type="tel"
                    {...register("phone")}
                    placeholder="+91-9876543210"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="career-experience" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Experience Level *
                  </Label>
                  <Select onValueChange={(value) => setValue("experience", value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      {experienceLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.experience && (
                    <p className="text-sm text-red-600 mt-1">{errors.experience.message}</p>
                  )}
                </div>
              </div>
              
              <div>
                <Label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 block">
                  Area of Interest *
                </Label>
                <RadioGroup
                  onValueChange={(value) => setValue("area", value)}
                  className="grid md:grid-cols-3 gap-4"
                >
                  {areaOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-3">
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label htmlFor={option.value} className="text-gray-700 dark:text-gray-300 cursor-pointer">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.area && (
                  <p className="text-sm text-red-600 mt-2">{errors.area.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="career-portfolio" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Resume/Portfolio URL
                </Label>
                <Input
                  id="career-portfolio"
                  type="url"
                  {...register("portfolio")}
                  placeholder="https://your-portfolio.com"
                  className="mt-2"
                />
                {errors.portfolio && (
                  <p className="text-sm text-red-600 mt-1">{errors.portfolio.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="career-message" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Why Cleershot? *
                </Label>
                <Textarea
                  id="career-message"
                  {...register("message")}
                  rows={4}
                  placeholder="Tell us what excites you about joining Cleershot and how you can contribute to our mission..."
                  className="mt-2 resize-none"
                />
                {errors.message && (
                  <p className="text-sm text-red-600 mt-1">{errors.message.message}</p>
                )}
              </div>
              
              <Button 
                type="submit"
                disabled={careerMutation.isPending}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 text-lg font-semibold transform hover:scale-105 transition-all"
              >
                {careerMutation.isPending ? "Submitting..." : "Submit Application"}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
