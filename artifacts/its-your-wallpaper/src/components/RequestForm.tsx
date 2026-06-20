import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { UploadCloud, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { toast } from "@/hooks/use-toast";

const indianPhoneRegex = /^(?:\+91|91)?\s?[6-9]\d{9}$/;

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  whatsapp: z.string().regex(indianPhoneRegex, "Please enter a valid Indian mobile number (+91 xxxxxxxxxx)"),
  deviceType: z.array(z.string()).min(1, "Please select at least one device type"),
  orientation: z.array(z.string()).min(1, "Please select at least one orientation"),
  mind: z.string().min(10, "Please share a bit more about what's in your mind"),
  feel: z.string().min(5, "Please describe the feeling"),
  remind: z.string().optional(),
  colors: z.string().optional(),
  avoid: z.string().optional(),
  consent: z.boolean().refine(val => val === true, "You must agree to the privacy terms"),
  upiSenderInfo: z.string().optional()
});

type FormValues = z.infer<typeof formSchema>;

const STEPS = [
  { label: "About You", fields: ["fullName", "email", "whatsapp"] as const },
  { label: "Your Device", fields: ["deviceType", "orientation"] as const },
  { label: "The Vision", fields: ["mind", "feel", "remind", "colors", "avoid"] as const },
  { label: "References & Consent", fields: ["consent"] as const },
  { label: "Select Package", fields: [] as const },
  { label: "Confirm & Pay", fields: ["upiSenderInfo"] as const },
];

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2 justify-center mb-10">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-semibold transition-all duration-300 ${
              i < current
                ? "bg-primary text-primary-foreground"
                : i === current
                ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                : "bg-secondary text-muted-foreground"
            }`}
          >
            {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
          </div>
          {i < total - 1 && (
            <div className={`h-0.5 w-8 rounded transition-all duration-300 ${i < current ? "bg-primary" : "bg-border"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

interface RequestFormProps {
  selectedPlan?: string | null;
  onResetPlan?: () => void;
}

export function RequestForm({ selectedPlan, onResetPlan }: RequestFormProps = {}) {
  const { user, signIn } = useAuth();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(0);
  const [referenceFiles, setReferenceFiles] = useState<File[]>([]);
  const [personalPhotoFile, setPersonalPhotoFile] = useState<File | null>(null);
  const [paymentScreenshotFile, setPaymentScreenshotFile] = useState<File | null>(null);

  const [chosenPlan, setChosenPlan] = useState<string>(selectedPlan || "Value Pack");

  useEffect(() => {
    if (selectedPlan) {
      setChosenPlan(selectedPlan);
    }
  }, [selectedPlan]);

  const planName = chosenPlan;
  let planAmount = 25;
  if (planName === "Value Pack") {
    planAmount = 60;
  } else if (planName === "Premium Vision") {
    planAmount = 25;
  }

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      whatsapp: "+91 ",
      deviceType: [],
      orientation: [],
      mind: "",
      feel: "",
      remind: "",
      colors: "",
      avoid: "",
      consent: false,
      upiSenderInfo: "",
    }
  });

  const onSubmit = async (values: FormValues) => {
    // Custom validation: Require either upiSenderInfo OR a payment screenshot upload
    if (!values.upiSenderInfo && !paymentScreenshotFile) {
      toast({
        title: "Payment details required",
        description: "Please enter your UPI ID/Number or upload a screenshot of your payment.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const cleanWhatsapp = values.whatsapp.replace(/\s+/g, "");
      const requestId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      const userId = user?.id || null;

      // 1. Upload reference files to Supabase Storage
      const referenceUrls: string[] = [];
      for (const file of referenceFiles) {
        const fileExt = file.name.split('.').pop();
        const safeName = file.name.replace(/[^a-zA-Z0-9]/g, '_');
        const filePath = `${userId || 'guests'}/${requestId}/ref_${Date.now()}_${safeName}.${fileExt}`;
        const { error } = await supabase.storage
          .from("reference-images")
          .upload(filePath, file);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
          .from("reference-images")
          .getPublicUrl(filePath);

        referenceUrls.push(publicUrl);
      }

      // 2. Upload personal photo to Supabase Storage
      let personalPhotoUrl: string | null = null;
      if (personalPhotoFile) {
        const fileExt = personalPhotoFile.name.split('.').pop();
        const safeName = personalPhotoFile.name.replace(/[^a-zA-Z0-9]/g, '_');
        const filePath = `${userId || 'guests'}/${requestId}/personal_${Date.now()}_${safeName}.${fileExt}`;
        const { error } = await supabase.storage
          .from("reference-images")
          .upload(filePath, personalPhotoFile);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
          .from("reference-images")
          .getPublicUrl(filePath);

        personalPhotoUrl = publicUrl;
      }

      // 3. Upload payment screenshot to Supabase Storage
      let paymentScreenshotUrl: string | null = null;
      if (paymentScreenshotFile) {
        const fileExt = paymentScreenshotFile.name.split('.').pop();
        const safeName = paymentScreenshotFile.name.replace(/[^a-zA-Z0-9]/g, '_');
        const filePath = `${userId || 'guests'}/${requestId}/payment_${Date.now()}_${safeName}.${fileExt}`;
        const { error } = await supabase.storage
          .from("reference-images")
          .upload(filePath, paymentScreenshotFile);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
          .from("reference-images")
          .getPublicUrl(filePath);

        paymentScreenshotUrl = publicUrl;
      }

      // 4. Save request record to Supabase Database
      const { error: insertError } = await supabase
        .from("wallpaper_requests")
        .insert({
          id: requestId,
          user_id: userId,
          full_name: values.fullName,
          email: values.email,
          whatsapp: cleanWhatsapp,
          device_type: values.deviceType.join(", "),
          orientation: values.orientation.join(", "),
          mind: values.mind,
          feel: values.feel,
          remind: values.remind || null,
          colors: values.colors || null,
          avoid: values.avoid || null,
          reference_image_urls: referenceUrls,
          personal_photo_url: personalPhotoUrl,
          price_plan: planName,
          amount: planAmount.toString(),
          upi_sender_info: values.upiSenderInfo || null,
          payment_screenshot_url: paymentScreenshotUrl,
        });

      if (insertError) throw insertError;

      // Send email notification via API server in the background
      try {
        const apiUrl = `${import.meta.env.VITE_API_URL || window.location.origin}/api/notify-order`;
        fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: requestId,
            fullName: values.fullName,
            email: values.email,
            whatsapp: cleanWhatsapp,
            deviceType: values.deviceType,
            orientation: values.orientation,
            mind: values.mind,
            feel: values.feel,
            remind: values.remind || "N/A",
            colors: values.colors || "N/A",
            avoid: values.avoid || "N/A",
            pricePlan: planName,
            amount: planAmount.toString(),
            upiSenderInfo: values.upiSenderInfo || "N/A",
            referenceImageUrls: referenceUrls,
            personalPhotoUrl: personalPhotoUrl || "",
            paymentScreenshotUrl: paymentScreenshotUrl || ""
          })
        }).catch(err => {
          console.error("Async email notification error:", err);
        });
      } catch (emailErr) {
        console.error("Failed to initiate email notification fetch:", emailErr);
      }

      setIsSubmitted(true);
      if (onResetPlan) onResetPlan();
      toast({
        title: "Request Submitted! 🎨✨",
        description: "We will reach you soon for your wallpaper.",
      });
    } catch (error: any) {
      console.error("Submission Error:", error);
      toast({
        title: "Submission Failed",
        description: error.message || "Failed to submit request to Supabase.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReferenceFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setReferenceFiles(files);
    }
  };

  const handlePersonalPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPersonalPhotoFile(e.target.files[0]);
    }
  };

  const handlePaymentScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPaymentScreenshotFile(e.target.files[0]);
    }
  };

  const handleNext = async () => {
    const fieldsToValidate = STEPS[step].fields as unknown as (keyof FormValues)[];
    const valid = await form.trigger(fieldsToValidate);
    if (valid) setStep(s => s + 1);
  };

  if (isSubmitted) {
    return (
      <section id="request" className="py-12 md:py-20 lg:py-24 bg-background">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <div className="bg-card border border-border/60 rounded-3xl p-6 md:p-10 lg:p-12 shadow-sm flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-serif mb-4">Your vision has been received.</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              We'll review it carefully and get back to you via WhatsApp or Email shortly.
            </p>
            <Button
              onClick={() => { setIsSubmitted(false); setStep(0); form.reset(); setReferenceFiles([]); setPersonalPhotoFile(null); setPaymentScreenshotFile(null); }}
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
    <section id="request" className="py-12 md:py-20 lg:py-24 bg-background">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="mb-6 md:mb-10 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl mb-3 font-serif">Share Your Vision</h2>
          <p className="text-muted-foreground">
            Take your time. The more you share, the better we craft.
          </p>
        </div>

        <div className="bg-card border border-border/60 rounded-2xl md:rounded-3xl p-4 md:p-8 lg:p-10 shadow-sm">
          <StepIndicator current={step} total={STEPS.length} />

          <div className="mb-6">
            <h3 className="text-xl font-serif font-medium mb-1">{STEPS[step].label}</h3>
            <div className="w-8 h-0.5 bg-primary/40 rounded-full" />
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

              {/* Step 0: About You */}
              {step === 0 && (
                <div className="space-y-5 animate-in fade-in-0 slide-in-from-right-4 duration-300">

                  {/* Google Sign In — hidden once signed in */}
                  {!user && (
                    <div className="space-y-3">
                      <button
                        type="button"
                        data-testid="button-google-signin"
                        onClick={signIn}
                        className="w-full flex items-center justify-center gap-3 h-11 px-4 rounded-xl border text-sm font-medium transition-all duration-200 hover:shadow-md active:scale-[0.99]"
                        style={{
                          background: "white",
                          border: "1px solid hsl(225 12% 88%)",
                          color: "hsl(220 20% 20%)",
                          boxShadow: "0 1px 3px hsl(220 20% 15% / 0.08)",
                        }}
                      >
                        <FcGoogle className="w-5 h-5 shrink-0" />
                        Continue with Google
                      </button>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px" style={{ background: "hsl(225 12% 88%)" }} />
                        <span className="text-xs font-medium" style={{ color: "hsl(220 10% 60%)" }}>or fill in manually</span>
                        <div className="flex-1 h-px" style={{ background: "hsl(225 12% 88%)" }} />
                      </div>
                    </div>
                  )}

                  {/* Signed-in greeting */}
                  {user && (
                    <div
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border"
                      style={{ background: "hsl(225 45% 32% / 0.05)", borderColor: "hsl(225 45% 32% / 0.15)" }}
                    >
                      <span
                        className="flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold text-white shrink-0"
                        style={{ background: "hsl(225 45% 32%)" }}
                      >
                        {user.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{user.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      </div>
                    </div>
                  )}

                  <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input data-testid="input-fullName" placeholder="Jane Doe" className="bg-background" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl><Input data-testid="input-email" placeholder="jane@example.com" type="email" className="bg-background" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="whatsapp" render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp Number</FormLabel>
                      <FormControl><Input data-testid="input-whatsapp" placeholder="+91 98765 43210" className="bg-background" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              )}

              {/* Step 1: Device (Multi-Select Checkboxes) */}
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <FormField control={form.control} name="deviceType" render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Device Type</FormLabel>
                        <div className="flex flex-col space-y-2">
                          {[["mobile", "Mobile"], ["desktop", "Desktop / Laptop"], ["tablet", "Tablet"], ["both", "Multiple Devices"]].map(([val, label]) => {
                            const isChecked = field.value?.includes(val);
                            return (
                              <FormItem key={val} className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={isChecked}
                                    onCheckedChange={(checked) => {
                                      const current = field.value || [];
                                      const updated = checked
                                        ? [...current, val]
                                        : current.filter((v: string) => v !== val);
                                      field.onChange(updated);
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal cursor-pointer">{label}</FormLabel>
                              </FormItem>
                            );
                          })}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="orientation" render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Orientation</FormLabel>
                        <div className="flex flex-col space-y-2">
                          {[["portrait", "Portrait (Vertical)"], ["landscape", "Landscape (Horizontal)"], ["square", "Square"]].map(([val, label]) => {
                            const isChecked = field.value?.includes(val);
                            return (
                              <FormItem key={val} className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <Checkbox
                                    checked={isChecked}
                                    onCheckedChange={(checked) => {
                                      const current = field.value || [];
                                      const updated = checked
                                        ? [...current, val]
                                        : current.filter((v: string) => v !== val);
                                      field.onChange(updated);
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal cursor-pointer">{label}</FormLabel>
                              </FormItem>
                            );
                          })}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                </div>
              )}

              {/* Step 2: The Vision */}
              {step === 2 && (
                <div className="space-y-5 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                  <FormField control={form.control} name="mind" render={({ field }) => (
                    <FormItem>
                      <FormLabel>What's in your mind?</FormLabel>
                      <p className="text-xs text-muted-foreground mb-1">Describe the scene, memory, or concept as clearly as possible.</p>
                      <FormControl><Textarea data-testid="input-mind" className="min-h-[100px] bg-background resize-y" placeholder="A quiet street corner in Tokyo at midnight during light rain..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="feel" render={({ field }) => (
                    <FormItem>
                      <FormLabel>What should this make you feel?</FormLabel>
                      <FormControl><Input data-testid="input-feel" className="bg-background" placeholder="Calm, focused, nostalgic, energetic..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="remind" render={({ field }) => (
                    <FormItem>
                      <FormLabel>What should it remind you of? <span className="text-muted-foreground font-normal">(Optional)</span></FormLabel>
                      <FormControl><Input className="bg-background" placeholder="My goals for this year, a trip to the mountains..." {...field} /></FormControl>
                    </FormItem>
                  )} />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="colors" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Colors <span className="text-muted-foreground font-normal">(Optional)</span></FormLabel>
                        <FormControl><Input className="bg-background" placeholder="Deep blues, warm creams..." {...field} /></FormControl>
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="avoid" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Things to avoid <span className="text-muted-foreground font-normal">(Optional)</span></FormLabel>
                        <FormControl><Input className="bg-background" placeholder="No neon, no text..." {...field} /></FormControl>
                      </FormItem>
                    )} />
                  </div>
                </div>
              )}

              {/* Step 3: References + Consent with Aligned Thumbnail Previews */}
              {step === 3 && (
                <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                  <div className="space-y-3">
                    <Label>Upload reference images <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                    <div className="border-2 border-dashed border-border/80 rounded-xl p-8 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleReferenceFilesChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        data-testid="input-references"
                      />
                      <div className="flex flex-col items-center justify-center space-y-3 pointer-events-none">
                        <UploadCloud className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                        <div className="text-sm font-medium">Click to upload or drag and drop</div>
                        <div className="text-xs text-muted-foreground">PNG, JPG up to 10MB</div>
                      </div>
                    </div>
                    {referenceFiles.length > 0 && (
                      <div className="space-y-2 bg-secondary/30 p-4 rounded-xl border border-border/40">
                        <span className="text-xs font-semibold text-foreground">Reference Images Preview:</span>
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                          {referenceFiles.map((file, i) => {
                            const url = URL.createObjectURL(file);
                            return (
                              <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-border bg-background shadow-sm">
                                <img src={url} alt={`Reference Preview ${i}`} className="w-full h-full object-cover" />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Label>Upload your own photo <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                    <div className="border-2 border-dashed border-border/80 rounded-xl p-6 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePersonalPhotoChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        data-testid="input-personal-photo"
                      />
                      <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                        <UploadCloud className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                        <div className="text-sm font-medium">
                          {personalPhotoFile ? `Selected: ${personalPhotoFile.name}` : "Add a personal photo"}
                        </div>
                        <div className="text-xs text-muted-foreground">Kept strictly private</div>
                      </div>
                    </div>
                    {personalPhotoFile && (
                      <div className="mt-2 flex justify-center">
                        <div className="relative w-24 h-24 aspect-square rounded-lg overflow-hidden border border-border bg-background shadow-sm">
                          <img src={URL.createObjectURL(personalPhotoFile)} alt="Personal Preview" className="w-full h-full object-cover" />
                        </div>
                      </div>
                    )}
                  </div>

                  <FormField control={form.control} name="consent" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 bg-secondary/30 rounded-xl border border-border/40">
                      <FormControl>
                        <Checkbox data-testid="checkbox-consent" checked={field.value} onCheckedChange={field.onChange} className="mt-1" />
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
              )}

              {/* Step 4: Select Package */}
              {step === 4 && (
                <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                  <div className="text-center max-w-md mx-auto mb-4">
                    <h3 className="text-xl font-serif font-medium text-foreground">Select Your Package</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Choose the package you want. Value Pack (₹60) is highly recommended!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Starter Card */}
                    <div 
                      onClick={() => setChosenPlan("Starter")}
                      className={`relative border rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between ${
                        chosenPlan === "Starter" 
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20" 
                          : "border-border hover:border-border/80 bg-card"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold text-foreground">Starter</span>
                          {chosenPlan === "Starter" && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <div className="text-2xl font-bold text-foreground mb-1">₹25</div>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                          A clean, personal wallpaper to get you started.
                        </p>
                      </div>
                      <div className="border-t border-border/50 pt-3 space-y-1.5">
                        <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1">Includes:</div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> 2 wallpapers
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> 1 device type
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> 1 round of revision
                        </div>
                      </div>
                    </div>

                    {/* Value Pack Card (Recommended) */}
                    <div 
                      onClick={() => setChosenPlan("Value Pack")}
                      className={`relative border-2 rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between ${
                        chosenPlan === "Value Pack" 
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20" 
                          : "border-primary/40 hover:border-primary/80 bg-card shadow-sm"
                      }`}
                    >
                      {/* Recommended Badge */}
                      <div 
                        className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider text-white shadow-sm"
                        style={{ backgroundColor: "hsl(38 55% 48%)" }}
                      >
                        Recommended
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2 mt-1">
                          <span className="text-sm font-bold text-foreground">Value Pack</span>
                          {chosenPlan === "Value Pack" && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <div className="text-2xl font-bold text-foreground mb-1">₹60</div>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                          More wallpapers for different moods and moments.
                        </p>
                      </div>
                      <div className="border-t border-border/50 pt-3 space-y-1.5">
                        <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1">Includes:</div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> 5 wallpapers
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> 2 device types
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> 2 rounds of revision
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> Priority delivery
                        </div>
                      </div>
                    </div>

                    {/* Premium Vision Card */}
                    <div 
                      onClick={() => setChosenPlan("Premium Vision")}
                      className={`relative border rounded-2xl p-5 cursor-pointer transition-all flex flex-col justify-between ${
                        chosenPlan === "Premium Vision" 
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20" 
                          : "border-border hover:border-border/80 bg-card"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-bold text-foreground">Premium Vision</span>
                          {chosenPlan === "Premium Vision" && <CheckCircle2 className="w-4 h-4 text-primary" />}
                        </div>
                        <div className="text-2xl font-bold text-foreground mb-1">₹25 <span className="text-xs font-normal text-muted-foreground">advance</span></div>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                          A fully custom project shaped around your exact requirement.
                        </p>
                      </div>
                      <div className="border-t border-border/50 pt-3 space-y-1.5">
                        <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1">Includes:</div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> Unlimited concepts
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> All device types
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-foreground/80">
                          <span className="text-primary text-[10px]">✔</span> Unlimited revisions
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Pay & Confirm (UPI QR Code Step) */}
              {step === 5 && (
                <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                  <div className="bg-secondary/20 p-4 rounded-xl border border-border/40 text-left space-y-3">
                    <h4 className="font-semibold text-foreground text-sm">Order Summary:</h4>
                    <div className="grid grid-cols-2 gap-y-1.5 text-xs text-muted-foreground">
                      <span>Selected Plan:</span>
                      <strong className="text-foreground text-right">{planName}</strong>
                      <span>Advance Amount:</span>
                      <strong className="text-foreground text-right">₹{planAmount}</strong>
                      <span>Device Types:</span>
                      <span className="text-foreground text-right truncate">
                        {form.getValues("deviceType")?.map(d => d.toUpperCase()).join(", ") || "None"}
                      </span>
                      <span>Orientation:</span>
                      <span className="text-foreground text-right truncate">
                        {form.getValues("orientation")?.map(o => o.toUpperCase()).join(", ") || "None"}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 text-center">
                    <p className="text-sm font-medium text-foreground">
                      Scan to pay <span className="font-bold text-primary">₹{planAmount}</span> via UPI
                    </p>
                    
                    {/* QR Code image pointing to the UPI payment link */}
                    <div className="mx-auto w-48 h-48 border p-2 bg-white rounded-2xl shadow-md flex items-center justify-center">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                          `upi://pay?pa=7261994009@ptyes&pn=ItsYourWallpaper&am=${planAmount}&cu=INR&tn=ItsYourWallpaper_${planName.replace(/\s+/g, '_')}`
                        )}`} 
                        alt="UPI Payment QR Code" 
                        className="w-full h-full"
                      />
                    </div>
                    
                    <p className="text-[11px] text-muted-foreground max-w-xs mx-auto">
                      Scan this QR code using PhonePe, GPay, Paytm, or any UPI app.
                    </p>

                    <div className="max-w-xs mx-auto">
                      <a
                        href={`upi://pay?pa=7261994009@ptyes&pn=ItsYourWallpaper&am=${planAmount}&cu=INR&tn=ItsYourWallpaper_${planName.replace(/\s+/g, '_')}`}
                        className="w-full flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-all border border-border/40"
                      >
                        Pay Directly via UPI App (Mobile)
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-border/40 pt-4 text-left space-y-4">
                    <FormField control={form.control} name="upiSenderInfo" render={({ field }) => (
                      <FormItem>
                        <FormLabel>UPI ID or Number used for Payment</FormLabel>
                        <p className="text-[11px] text-muted-foreground mb-1.5">Enter the UPI ID (e.g. name@okaxis) or the phone number from which you completed the payment.</p>
                        <FormControl>
                          <Input 
                            data-testid="input-upi-sender" 
                            placeholder="e.g. 9876543210 or yourname@upi" 
                            className="bg-background" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <div className="space-y-2">
                      <Label>OR: Upload Payment Screenshot</Label>
                      <div className="border-2 border-dashed border-border/80 rounded-xl p-4 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePaymentScreenshotChange}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="flex flex-col items-center justify-center space-y-1 pointer-events-none">
                          <UploadCloud className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                          <div className="text-xs font-semibold">
                            {paymentScreenshotFile ? `Screenshot: ${paymentScreenshotFile.name}` : "Upload payment screenshot"}
                          </div>
                          <span className="text-[10px] text-muted-foreground">PNG, JPG up to 10MB</span>
                        </div>
                      </div>
                      {paymentScreenshotFile && (
                        <div className="mt-2 flex justify-center">
                          <div className="relative w-20 h-20 aspect-square rounded-lg overflow-hidden border border-border bg-background shadow-sm">
                            <img src={URL.createObjectURL(paymentScreenshotFile)} alt="Payment Screenshot Preview" className="w-full h-full object-cover" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-border/40">
                {step > 0 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(s => s - 1)}
                    className="rounded-full gap-2"
                    data-testid="button-prev"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </Button>
                ) : <div />}

                {step < STEPS.length - 1 ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    className="rounded-full gap-2 bg-primary hover:bg-primary/90"
                    data-testid="button-next"
                  >
                    Next <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    size="lg"
                    className="rounded-full bg-primary hover:bg-primary/90 px-8"
                    data-testid="button-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit My Vision"}
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
