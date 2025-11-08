// "use client"
// import { motion } from "framer-motion";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { z } from "zod";
// import { useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Label } from "@/components/ui/label";
// import { useToast } from "@/hooks/use-toast";
// import { apiRequest } from "@/lib/queryClient";
// import { LEAD_DEBUG, dlog } from "@/lib/leadDebug";

// const contactSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Please enter a valid email address"),
//   phone: z.string().optional(),
//   company: z.string().optional(),
//   website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
//   message: z.string().refine((val) => {
//     // If message contains "I'm interested in the" (pre-populated), skip minimum length validation
//     if (val.includes("I'm interested in the")) {
//       return val.length > 0;
//     }
//     // Otherwise, require minimum 10 characters
//     return val.length >= 10;
//   }, "Message must be at least 10 characters")
// });

// type ContactFormData = z.infer<typeof contactSchema>;

// export default function SimpleContactForm() {
//   const { toast } = useToast();
//   const queryClient = useQueryClient();

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors }
//   } = useForm<ContactFormData>({
//     resolver: zodResolver(contactSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       phone: "",
//       company: "",
//       website: "",
//       message: ""
//     }
//   });

//   useEffect(() => {
//     if (!LEAD_DEBUG) return;
//     const form = document.getElementById("contact-form") as HTMLFormElement | null;
//     dlog("mounted. found contact-form?", !!form);
//     if (form) {
//       // brief highlight to confirm scroll target
//       form.classList.add("lead-debug-flash");
//       setTimeout(() => form.classList.remove("lead-debug-flash"), 1000);
//     }
//   }, []);

//   const contactMutation = useMutation({
//     mutationFn: (data: ContactFormData) => apiRequest("POST", "/api/contact", data),
//     onSuccess: () => {
//       toast({
//         title: "Message received successfully!",
//         description: "We'll get back to you within 2 business days.",
//       });
//       reset();
//     },
//     onError: () => {
//       toast({
//         title: "Error sending message",
//         description: "Please try again later or contact us directly.",
//         variant: "destructive",
//       });
//     }
//   });

//   const onSubmit = (data: ContactFormData) => {
//     dlog("form submitted with data:", data);
    
//     // Store the form data for potential backend processing
//     contactMutation.mutate(data);
    
//     toast({
//       title: "Message received successfully!",
//       description: "We'll get back to you within 2 business days.",
//     });
//   };

//   return (
//     <section className="py-20 bg-background-card" id="contact">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div 
//           className="text-center mb-12"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           {/* <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground-dark">
//             Let's Collaborate
//           </h2> */}
//           <h2 className="text-4xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-tight">
//         Let's{" "}
//         <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//           Collaborate
//         </span>
//       </h2>
//           <p className="text-xl text-muted-foreground mb-8">
//             Ready to partner with us? Let's explore opportunities together.
//           </p>
//         </motion.div>
        
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="bg-white rounded-3xl p-8 shadow-xl border border-border-light"
//           >
//             <form 
//               id="contact-form" 
//               onSubmit={handleSubmit(onSubmit)} 
//               className="space-y-6 scroll-mt-24" 
//               style={{ scrollMarginTop: '96px' }}
//             >
//               <div>
//                 <Label htmlFor="name" className="text-sm font-medium text-foreground-dark mb-2 block">
//                   Name
//                 </Label>
//                 <Input
//                   id="name"
//                   {...register("name")}
//                   placeholder="Your name"
//                   className="w-full"
//                 />
//                 {errors.name && (
//                   <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
//                 )}
//               </div>

//               <div>
//                 <Label htmlFor="email" className="text-sm font-medium text-foreground-dark mb-2 block">
//                   Email
//                 </Label>
//                 <Input
//                   id="email"
//                   type="email"
//                   {...register("email")}
//                   placeholder="your@email.com"
//                   className="w-full"
//                 />
//                 {errors.email && (
//                   <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
//                 )}
//               </div>

//               <div>
//                 <Label htmlFor="phone" className="text-sm font-medium text-foreground-dark mb-2 block">
//                   Phone Number (Optional)
//                 </Label>
//                 <Input
//                   id="phone"
//                   type="tel"
//                   {...register("phone")}
//                   placeholder="+91 9876543210"
//                   className="w-full"
//                 />
//               </div>

//               <div>
//                 <Label htmlFor="company" className="text-sm font-medium text-foreground-dark mb-2 block">
//                   Company Name (Optional)
//                 </Label>
//                 <Input
//                   id="company"
//                   {...register("company")}
//                   placeholder="Your company"
//                   className="w-full"
//                 />
//               </div>

//               <div>
//                 <Label htmlFor="website" className="text-sm font-medium text-foreground-dark mb-2 block">
//                   Company Website (Optional)
//                 </Label>
//                 <Input
//                   id="website"
//                   type="url"
//                   {...register("website")}
//                   placeholder="https://yoursite.com"
//                   className="w-full"
//                 />
//                 {errors.website && (
//                   <p className="text-sm text-red-500 mt-1">{errors.website.message}</p>
//                 )}
//               </div>

//               <div>
//                 <Label htmlFor="message" className="text-sm font-medium text-foreground-dark mb-2 block">
//                   Message
//                 </Label>
//                 <Textarea
//                   id="message"
//                   {...register("message")}
//                   placeholder="Tell us about your business and what you need help with..."
//                   rows={5}
//                   className="w-full resize-none"
//                 />
//                 {errors.message && (
//                   <p className="text-sm text-red-500 mt-1">{errors.message.message}</p>
//                 )}
//               </div>

//               <Button
//                 type="submit"
//                 disabled={contactMutation.isPending}
//                 className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-full"
//                 data-testid="button-submit"
//               >
//                 {contactMutation.isPending ? "Sending..." : "Send Message"}
//               </Button>
//             </form>
//           </motion.div>

//           {/* CTA Section */}
//           <motion.div
//             initial={{ opacity: 0, x: 30 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="text-center lg:text-left"
//           >
//             <h3 className="text-3xl font-bold text-foreground-dark mb-6">
//               Prefer to talk directly?
//             </h3>
//             <p className="text-lg text-muted-foreground mb-8">
//               Book a 30-minute strategy call with Nimit to discuss your marketing challenges and opportunities.
//             </p>
//             <Button
//               onClick={() => window.open('https://calendly.com/nimit-cleershot/30min', '_blank')}
//               size="lg"
//               className="bg-accent-purple hover:bg-accent-purple/90 text-white px-8 py-4 text-lg rounded-full shadow-lg"
//             >
//               Book a Call
//             </Button>
//             <p className="text-sm text-muted-foreground mt-4">
//               Free consultation • No strings attached
//             </p>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client"
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { LEAD_DEBUG, dlog } from "@/lib/leadDebug";
import { Calendar, MessageSquare, User, Mail, Phone, Building2, Globe, Clock, Shield } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  message: z.string().refine((val) => {
    if (val.includes("I'm interested in the")) {
      return val.length > 0;
    }
    return val.length >= 10;
  }, "Message must be at least 10 characters")
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function SimpleContactForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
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

  useEffect(() => {
    if (!LEAD_DEBUG) return;
    const form = document.getElementById("contact-form");
    dlog("mounted. found contact-form?", !!form);
    if (form) {
      form.classList.add("lead-debug-flash");
      setTimeout(() => form.classList.remove("lead-debug-flash"), 1000);
    }
  }, []);

  const contactMutation = useMutation({
    mutationFn: (data: ContactFormData) => apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      toast({
        title: "Message received successfully!",
        description: "We'll get back to you within 2 business days.",
      });
      reset();
    },
    onError: () => {
      toast({
        title: "Error sending message",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: ContactFormData) => {
    dlog("form submitted with data:", data);
    contactMutation.mutate(data);
    toast({
      title: "Message received successfully!",
      description: "We'll get back to you within 2 business days.",
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" id="contact">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full filter blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Let's{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Collaborate
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to partner with us? Let's explore opportunities together.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-5 gap-8 items-start max-w-6xl mx-auto">
          {/* Contact Form - Takes up 3 columns */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            <div className="p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Send us a message</h3>
                  <p className="text-sm text-gray-500">We'll respond within 2 business days</p>
                </div>
              </div>

              <div 
                id="contact-form" 
                className="space-y-5 scroll-mt-24 !outline-none" 
                style={{ scrollMarginTop: '96px' }}
              >
                <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-5">
                  {/* Name Field */}
                  <motion.div variants={itemVariants}>
                    <Label htmlFor="name" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      Name
                    </Label>
                    <Input
                      id="name"
                      {...register("name")}
                      placeholder="Your name"
                      className="w-full h-12 px-4 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl transition-all"
                    />
                    {errors.name && (
                      <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                        <span className="text-xs">⚠</span> {errors.name.message}
                      </p>
                    )}
                  </motion.div>

                  {/* Email & Phone in Grid */}
                  <div className="grid md:grid-cols-2 gap-5">
                    <motion.div variants={itemVariants}>
                      <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        {...register("email")}
                        placeholder="your@email.com"
                        className="w-full h-12 px-4 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl transition-all"
                      />
                      {errors.email && (
                        <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                          <span className="text-xs">⚠</span> {errors.email.message}
                        </p>
                      )}
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <Label htmlFor="phone" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        Phone Number <span className="text-xs text-gray-400">(Optional)</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        {...register("phone")}
                        placeholder="+91 9876543210"
                        className="w-full h-12 px-4 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl transition-all"
                      />
                    </motion.div>
                  </div>

                  {/* Company & Website in Grid */}
                  <div className="grid md:grid-cols-2 gap-5">
                    <motion.div variants={itemVariants}>
                      <Label htmlFor="company" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        Company Name <span className="text-xs text-gray-400">(Optional)</span>
                      </Label>
                      <Input
                        id="company"
                        {...register("company")}
                        placeholder="Your company"
                        className="w-full h-12 px-4 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl transition-all"
                      />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <Label htmlFor="website" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-gray-400" />
                        Website <span className="text-xs text-gray-400">(Optional)</span>
                      </Label>
                      <Input
                        id="website"
                        type="url"
                        {...register("website")}
                        placeholder="https://yoursite.com"
                        className="w-full h-12 px-4 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl transition-all"
                      />
                      {errors.website && (
                        <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                          <span className="text-xs">⚠</span> {errors.website.message}
                        </p>
                      )}
                    </motion.div>
                  </div>

                  {/* Message Field */}
                  <motion.div variants={itemVariants}>
                    <Label htmlFor="message" className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-gray-400" />
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      {...register("message")}
                      placeholder="Tell us about your business and what you need help with..."
                      rows={5}
                      className="w-full px-4 py-3 border-gray-200 focus:border-blue-500 focus:ring-blue-500 rounded-xl resize-none transition-all"
                    />
                    {errors.message && (
                      <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                        <span className="text-xs">⚠</span> {errors.message.message}
                      </p>
                    )}
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <Button
                      type="button"
                      onClick={handleSubmit(onSubmit)}
                      disabled={contactMutation.isPending}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white h-14 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                      data-testid="button-submit"
                    >
                      {contactMutation.isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* CTA Section - Takes up 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Book a Call Card */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 shadow-2xl text-white">
              <div className="bg-white/20 backdrop-blur-sm w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">
                Prefer to talk directly?
              </h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                Book a 30-minute strategy call to discuss your marketing challenges and opportunities.
              </p>
              <Button
                onClick={() => window.open('https://calendly.com/nimit-cleershot/30min', '_blank')}
                className="w-full bg-white text-purple-600 hover:bg-gray-50 h-12 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                Book a Call
              </Button>
              <p className="text-sm text-white/80 mt-4 text-center">
                Free consultation • No strings attached
              </p>
            </div>

            {/* Info Cards */}
            <div className="hidden md:block bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Quick Response</h4>
                    <p className="text-sm text-gray-600">We reply within 2 business days</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-purple-100 p-2 rounded-lg mt-0.5">
                    <User className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Personal Touch</h4>
                    <p className="text-sm text-gray-600">Direct communication with our team</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 p-2 rounded-lg mt-0.5">
                    <Shield className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Your Privacy Matters</h4>
                    <p className="text-sm text-gray-600">We never share your information</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}