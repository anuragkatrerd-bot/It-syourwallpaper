import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { UploadCloud, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  whatsapp: z.string().min(5, "WhatsApp number is required"),
  deviceType: z.enum(["mobile", "desktop", "tablet", "both"], { required_error: "Please select a device type" }),
  orientation: z.enum(["portrait", "landscape", "square"], { required_error: "Please select an orientation" }),
  mind: z.string().min(10, "Please share a bit more about what's in your mind"),
  feel: z.string().min(5, "Please describe the feeling"),
  remind: z.string().optional(),
  colors: z.string().optional(),
  avoid: z.string().optional(),
  consent: z.boolean().refine(val => val === true, "You must agree to the privacy terms")
});

export function RequestForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [filenames, setFilenames] = useState<string[]>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      whatsapp: "",
      mind: "",
      feel: "",
      remind: "",
      colors: "",
      avoid: "",
      consent: false,
    }
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    // TODO: Connect to actual backend API
    console.log("Form submitted:", values);
    setIsSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const names = Array.from(e.target.files).map(file => file.name);
      setFilenames(names);
    }
  };

  if (isSubmitted) {
    return (
      <section id="request" className="py-24 bg-background">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="bg-card border border-border/60 rounded-3xl p-12 shadow-sm flex flex-col items-center">
            <CheckCircle2 className="w-16 h-16 text-primary mb-6" />
            <h2 className="text-3xl font-serif mb-4">Your vision has been received.</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We'll review it carefully and reach out to you via WhatsApp or Email shortly.
            </p>
            <Button 
              onClick={() => setIsSubmitted(false)}
              variant="outline"
              className="rounded-full"
            >
              Submit Another Request
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="request" className="py-24 bg-background">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 font-serif">Share Your Vision</h2>
          <p className="text-lg text-muted-foreground">
            Take your time. The more you share, the better we can craft something that feels right.
          </p>
        </div>

        <div className="bg-card border border-border/60 rounded-3xl p-6 md:p-10 shadow-sm">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Personal Details */}
              <div className="space-y-6">
                <h3 className="text-xl font-medium border-b border-border/50 pb-2">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input placeholder="Jane Doe" className="bg-background" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl><Input placeholder="jane@example.com" type="email" className="bg-background" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="whatsapp" render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp Number</FormLabel>
                      <FormControl><Input placeholder="+91 98765 43210" className="bg-background" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>

              {/* Format & Style */}
              <div className="space-y-6 pt-4">
                <h3 className="text-xl font-medium border-b border-border/50 pb-2">Format</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <FormField control={form.control} name="deviceType" render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Device Type</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl><RadioGroupItem value="mobile" /></FormControl>
                            <FormLabel className="font-normal cursor-pointer">Mobile</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl><RadioGroupItem value="desktop" /></FormControl>
                            <FormLabel className="font-normal cursor-pointer">Desktop / Laptop</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl><RadioGroupItem value="tablet" /></FormControl>
                            <FormLabel className="font-normal cursor-pointer">Tablet</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl><RadioGroupItem value="both" /></FormControl>
                            <FormLabel className="font-normal cursor-pointer">Multiple Devices</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <FormField control={form.control} name="orientation" render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Orientation</FormLabel>
                      <FormControl>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl><RadioGroupItem value="portrait" /></FormControl>
                            <FormLabel className="font-normal cursor-pointer">Portrait (Vertical)</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl><RadioGroupItem value="landscape" /></FormControl>
                            <FormLabel className="font-normal cursor-pointer">Landscape (Horizontal)</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl><RadioGroupItem value="square" /></FormControl>
                            <FormLabel className="font-normal cursor-pointer">Square</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>

              {/* The Vision */}
              <div className="space-y-6 pt-4">
                <h3 className="text-xl font-medium border-b border-border/50 pb-2">The Vision</h3>
                
                <FormField control={form.control} name="mind" render={({ field }) => (
                  <FormItem>
                    <FormLabel>What's in your mind?</FormLabel>
                    <p className="text-xs text-muted-foreground mb-2">Describe the scene, memory, or concept as clearly as possible.</p>
                    <FormControl><Textarea className="min-h-[100px] bg-background resize-y" placeholder="A quiet street corner in Tokyo at midnight during light rain..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="feel" render={({ field }) => (
                  <FormItem>
                    <FormLabel>What should this wallpaper make you feel?</FormLabel>
                    <FormControl><Input className="bg-background" placeholder="Calm, focused, nostalgic, energetic..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="remind" render={({ field }) => (
                  <FormItem>
                    <FormLabel>What should it remind you of? <span className="text-muted-foreground font-normal">(Optional)</span></FormLabel>
                    <FormControl><Input className="bg-background" placeholder="My goals for this year, a trip to the mountains..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="colors" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Colors <span className="text-muted-foreground font-normal">(Optional)</span></FormLabel>
                      <FormControl><Input className="bg-background" placeholder="Deep blues, warm creams, monochrome..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="avoid" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Things to avoid <span className="text-muted-foreground font-normal">(Optional)</span></FormLabel>
                      <FormControl><Input className="bg-background" placeholder="No neon, no text, no sharp edges..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>

              {/* Uploads */}
              <div className="space-y-6 pt-4">
                <h3 className="text-xl font-medium border-b border-border/50 pb-2">References</h3>
                <div className="space-y-4">
                  <Label>Upload reference images <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                  <div className="border-2 border-dashed border-border/80 rounded-xl p-8 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                    />
                    <div className="flex flex-col items-center justify-center space-y-3">
                      <UploadCloud className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                      <div className="text-sm font-medium">Click to upload or drag and drop</div>
                      <div className="text-xs text-muted-foreground">PNG, JPG up to 10MB</div>
                    </div>
                  </div>
                  {filenames.length > 0 && (
                    <div className="text-sm text-muted-foreground bg-secondary/30 p-3 rounded-lg flex flex-col gap-1">
                      <span className="font-medium text-foreground">Selected files:</span>
                      {filenames.map((name, i) => <span key={i} className="truncate">{name}</span>)}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-border/50">
                <FormField control={form.control} name="consent" render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 bg-secondary/30 rounded-xl border border-border/40">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} className="mt-1" />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="cursor-pointer text-sm font-medium leading-relaxed">
                        I understand my request and uploaded references will only be used to create my wallpaper and will not be shared publicly without my permission.
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )} />
              </div>

              <Button type="submit" size="lg" className="w-full rounded-full h-14 text-lg bg-primary hover:bg-primary/90">
                Submit My Vision
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
