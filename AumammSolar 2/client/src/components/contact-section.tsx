import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Mail, Phone, MapPin, University, School, Handshake, Globe } from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";
import type { z } from "zod";

type ContactFormData = z.infer<typeof insertContactSchema>;

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      organization: "",
      interest: "",
      message: ""
    }
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contacts", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you soon.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: () => {
      toast({
        title: "Failed to send message",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-forest mb-4">Let's Collaborate</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join us in revolutionizing sustainable energy. Whether you're a researcher, educator, or sustainability advocate, we'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-sage/5 to-ocean/5 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-forest mb-6">Get in Touch</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="organization"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Organization</FormLabel>
                      <FormControl>
                        <Input placeholder="Your University/Company" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="interest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Interest Area</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your primary interest" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="research">Research Collaboration</SelectItem>
                          <SelectItem value="education">Educational Implementation</SelectItem>
                          <SelectItem value="funding">Investment/Funding</SelectItem>
                          <SelectItem value="pilot">Pilot Program</SelectItem>
                          <SelectItem value="licensing">Technology Licensing</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={4} 
                          placeholder="Tell us about your project or how you'd like to collaborate..."
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-forest text-white hover:bg-forest/90"
                  disabled={contactMutation.isPending}
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-forest mb-6">Connect With Us</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-forest">Email</div>
                    <div className="text-gray-600">hello@aumamm.org</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-ocean rounded-full flex items-center justify-center">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-forest">Phone</div>
                    <div className="text-gray-600">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-sunshine rounded-full flex items-center justify-center">
                    <MapPin className="text-forest" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-forest">Location</div>
                    <div className="text-gray-600">San Francisco, CA</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div>
              <h4 className="text-lg font-semibold text-forest mb-4">Follow Our Journey</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 bg-forest rounded-full flex items-center justify-center text-white hover:bg-forest/80 transition-colors">
                  <FaTwitter size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-forest rounded-full flex items-center justify-center text-white hover:bg-forest/80 transition-colors">
                  <FaLinkedin size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-forest rounded-full flex items-center justify-center text-white hover:bg-forest/80 transition-colors">
                  <FaGithub size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-forest rounded-full flex items-center justify-center text-white hover:bg-forest/80 transition-colors">
                  <FaYoutube size={20} />
                </a>
              </div>
            </div>

            {/* Partnership Opportunities */}
            <div className="bg-gradient-to-br from-forest/5 to-sage/10 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-forest mb-3">Partnership Opportunities</h4>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center">
                  <University className="text-sage mr-3" size={16} />
                  <span>Academic Research Partnerships</span>
                </div>
                <div className="flex items-center">
                  <School className="text-ocean mr-3" size={16} />
                  <span>Educational Institution Programs</span>
                </div>
                <div className="flex items-center">
                  <Handshake className="text-forest mr-3" size={16} />
                  <span>Corporate Sustainability Initiatives</span>
                </div>
                <div className="flex items-center">
                  <Globe className="text-sage mr-3" size={16} />
                  <span>NGO and Non-Profit Collaborations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
