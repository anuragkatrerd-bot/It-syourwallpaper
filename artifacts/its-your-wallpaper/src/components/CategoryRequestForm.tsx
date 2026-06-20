import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { UploadCloud, CheckCircle2, ArrowRight, ArrowLeft, X, MessageSquare, PhoneCall } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import { toast } from "@/hooks/use-toast";

const indianPhoneRegex = /^(?:\+91|91)?\s?[6-9]\d{9}$/;

// Form schema
const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  whatsapp: z.string().regex(indianPhoneRegex, "Please enter a valid Indian mobile number (+91 xxxxxxxxxx)"),
  mind: z.string().optional(),
  colors: z.string().optional(),
  avoid: z.string().optional(),
  upiSenderInfo: z.string().optional()
});

type FormValues = z.infer<typeof formSchema>;

interface CategoryRequestFormProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory: "sticker" | "online_card";
}

export function CategoryRequestForm({ isOpen, onClose, defaultCategory }: CategoryRequestFormProps) {
  const { user, signIn } = useAuth();
  
  // States
  const [category, setCategory] = useState<"sticker" | "online_card">("online_card");
  const [step, setStep] = useState(0); // 0: Contact, 1: Choose Path, 2: Description (if Option A), 3: Pay
  const [flowPath, setFlowPath] = useState<"describe" | "callback" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // File uploads
  const [referenceFiles, setReferenceFiles] = useState<File[]>([]);
  const [personalPhotoFile, setPersonalPhotoFile] = useState<File | null>(null);
  const [paymentScreenshotFile, setPaymentScreenshotFile] = useState<File | null>(null);

  // Pricing based on selected category
  const planAmount = category === "sticker" ? 100 : 300;
  const planLabel = category === "sticker" ? "Stickers" : "Online Cards";

  // Sync category state when defaultCategory prop changes
  useEffect(() => {
    setCategory("online_card");
    setStep(0);
    setFlowPath(null);
    setIsSuccess(false);
  }, [defaultCategory, isOpen]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      whatsapp: "+91 ",
      mind: "",
      colors: "",
      avoid: "",
      upiSenderInfo: ""
    }
  });

  // Pre-fill user details if logged in
  useEffect(() => {
    if (user && isOpen) {
      form.setValue("fullName", user.name || "");
      form.setValue("email", user.email || "");
    }
  }, [user, isOpen, form]);

  if (!isOpen) return null;

  const handleNext = async () => {
    // Validate fields for current step
    let fieldsToValidate: (keyof FormValues)[] = [];
    if (step === 0) {
      fieldsToValidate = ["fullName", "email", "whatsapp"];
    } else if (step === 2 && flowPath === "describe") {
      // Validate description length
      const mindVal = form.getValues("mind") || "";
      if (mindVal.trim().length < 10) {
        form.setError("mind", { type: "manual", message: "Please share a bit more about your requirement (min 10 chars)" });
        return;
      }
      form.clearErrors("mind");
    }

    const valid = await form.trigger(fieldsToValidate);
    if (!valid) return;

    if (step === 0) {
      setStep(1);
    } else if (step === 1) {
      if (flowPath === "describe") {
        setStep(2);
      } else {
        setStep(3); // Skip straight to payment
      }
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step === 3 && flowPath === "callback") {
      setStep(1);
    } else {
      setStep(s => s - 1);
    }
  };

  const onSubmit = async (values: FormValues) => {
    // Validate payment info (require UPI ID or Screenshot upload)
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

      // 2. Upload personal photo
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

      // 3. Upload payment screenshot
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

      // 4. Save record to Supabase
      const { error: insertError } = await supabase
        .from("wallpaper_requests")
        .insert({
          id: requestId,
          user_id: userId,
          full_name: values.fullName,
          email: values.email,
          whatsapp: cleanWhatsapp,
          device_type: null,
          orientation: null,
          mind: flowPath === "describe" ? values.mind || null : "Direct callback requested",
          feel: flowPath === "describe" ? "N/A - Describe details route" : "N/A - Direct callback route",
          remind: values.colors || null, // color preference
          colors: values.avoid || null,  // avoid elements
          reference_image_urls: referenceUrls,
          personal_photo_url: personalPhotoUrl,
          price_plan: planLabel,
          amount: planAmount.toString(),
          upi_sender_info: values.upiSenderInfo || null,
          payment_screenshot_url: paymentScreenshotUrl,
          category: category
        });

      if (insertError) throw insertError;

      // 5. Send email notification via backend in the background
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
            deviceType: "N/A",
            orientation: "N/A",
            mind: flowPath === "describe" ? values.mind || "N/A" : "Direct callback requested",
            feel: flowPath === "describe" ? "Describe Details flow" : "Direct Callback flow",
            remind: "N/A",
            colors: values.colors || "N/A",
            avoid: values.avoid || "N/A",
            pricePlan: planLabel,
            amount: planAmount.toString(),
            upiSenderInfo: values.upiSenderInfo || "N/A",
            referenceImageUrls: referenceUrls,
            personalPhotoUrl: personalPhotoUrl || "",
            paymentScreenshotUrl: paymentScreenshotUrl || "",
            category: category
          })
        }).catch(err => console.error("Category notify error:", err));
      } catch (e) {
        console.error("Failed to initiate category email notification:", e);
      }

      setIsSuccess(true);
      toast({
        title: "Request Received! 🎉✨",
        description: "We will contact you shortly regarding your custom order.",
      });
    } catch (e: any) {
      console.error("Error submitting category request:", e);
      toast({
        title: "Submission failed",
        description: e.message || "Failed to save request. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReferenceFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setReferenceFiles(Array.from(e.target.files));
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

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-background border border-border/80 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-6 md:p-8 lg:p-10 shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground p-1.5 rounded-lg hover:bg-secondary transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-serif mb-4 text-foreground">Your order has been placed!</h2>
            <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-md">
              We have received your payment details and custom requirements. We will connect with you via WhatsApp or Email within a few hours to kick off the design process.
            </p>
            <Button onClick={onClose} className="rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
              Done
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Header */}
            <div className="border-b border-border/40 pb-5 text-center">
              <h2 className="text-xl md:text-2xl font-serif text-foreground mb-2">Dedicate an Online Card / Website</h2>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-lg mx-auto">
                An Online Card is a dedicated, complete interactive website custom-built for your friends, loved ones, parents, or partners. It can be a love card, a sorry card, a birthday dedication, or anything you want to express by dedicating a complete website to them.
              </p>
            </div>

            {/* Stepper Indicator */}
            <div className="flex justify-center gap-1.5 items-center">
              {[0, 1, flowPath === "describe" ? 2 : null, 3].map((sIndex, idx) => {
                if (sIndex === null) return null;
                const isCompleted = step > sIndex;
                const isActive = step === sIndex;
                return (
                  <div key={idx} className="flex items-center">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isCompleted ? "bg-primary text-white" : isActive ? "bg-primary/10 text-primary ring-2 ring-primary" : "bg-secondary text-muted-foreground"
                    }`}>
                      {isCompleted ? "✔" : idx + 1}
                    </div>
                    {idx < (flowPath === "describe" ? 3 : 2) && (
                      <div className={`h-0.5 w-6 ${isCompleted ? "bg-primary" : "bg-border"}`} />
                    )}
                  </div>
                );
              })}
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                
                {/* Step 0: User Info */}
                {step === 0 && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-right-3 duration-200">
                    
                    {!user && (
                      <div className="space-y-3">
                        <button
                          type="button"
                          onClick={signIn}
                          className="w-full flex items-center justify-center gap-2 h-10 px-4 rounded-xl border text-xs font-semibold bg-background hover:bg-secondary/40 transition-colors"
                        >
                          <FcGoogle className="w-4 h-4 shrink-0" />
                          Quick-fill details with Google
                        </button>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-px bg-border/50" />
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">or fill in manually</span>
                          <div className="flex-1 h-px bg-border/50" />
                        </div>
                      </div>
                    )}

                    <FormField control={form.control} name="fullName" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl><Input placeholder="Your Name" className="bg-background" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl><Input placeholder="you@example.com" type="email" className="bg-background" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="whatsapp" render={({ field }) => (
                      <FormItem>
                        <FormLabel>WhatsApp Number</FormLabel>
                        <FormControl><Input className="bg-background" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                )}

                {/* Step 1: Choose Flow Path */}
                {step === 1 && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-right-3 duration-200">
                    <div className="text-center max-w-sm mx-auto mb-2">
                      <h4 className="font-serif font-medium text-foreground text-base">How would you like to build?</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">Tell us details now, or let us reach out directly.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Option A: Describe details */}
                      <div
                        onClick={() => setFlowPath("describe")}
                        className={`border rounded-2xl p-5 cursor-pointer flex flex-col items-center text-center transition-all ${
                          flowPath === "describe"
                            ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                            : "border-border hover:border-border/80 bg-card"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary/10 mb-3 text-primary">
                          <MessageSquare className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-semibold text-foreground">Describe Details Now</span>
                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                          Provide requirements, color choices, and reference images directly.
                        </p>
                      </div>

                      {/* Option B: Direct callback */}
                      <div
                        onClick={() => setFlowPath("callback")}
                        className={`border rounded-2xl p-5 cursor-pointer flex flex-col items-center text-center transition-all ${
                          flowPath === "callback"
                            ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                            : "border-border hover:border-border/80 bg-card"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary/10 mb-3 text-primary">
                          <PhoneCall className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-semibold text-foreground">Connect With Me Directly</span>
                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                          Skip details, pay the confirmation advance, and we will call/message you!
                        </p>
                      </div>
                    </div>
                    {flowPath === null && (
                      <p className="text-center text-xs text-destructive mt-2">Please select one options to proceed.</p>
                    )}
                  </div>
                )}

                {/* Step 2: Description (If Option A) */}
                {step === 2 && flowPath === "describe" && (
                  <div className="space-y-5 animate-in fade-in slide-in-from-right-3 duration-200">
                    <FormField control={form.control} name="mind" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Describe your Website / Online Card vision</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us what you want to capture in this custom website. Mention the dedicated recipient, preferred style, pages or sections, color scheme, messages, and theme." 
                            className="bg-background min-h-[90px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="colors" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Color Preferences</FormLabel>
                          <FormControl><Input placeholder="e.g. Muted gold, white" className="bg-background" {...field} /></FormControl>
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="avoid" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Things to Avoid</FormLabel>
                          <FormControl><Input placeholder="e.g. Neon colors" className="bg-background" {...field} /></FormControl>
                        </FormItem>
                      )} />
                    </div>

                    {/* Reference Images */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold">Reference Images (Optional)</Label>
                      <div className="border border-dashed border-border/80 rounded-xl p-4 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                        <input type="file" multiple accept="image/*" onChange={handleReferenceFilesChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                        <div className="flex flex-col items-center justify-center space-y-1 pointer-events-none">
                          <UploadCloud className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                          <div className="text-xs font-medium">Upload reference images</div>
                        </div>
                      </div>
                      {referenceFiles.length > 0 && (
                        <div className="grid grid-cols-5 gap-1.5 bg-secondary/20 p-2.5 rounded-xl border">
                          {referenceFiles.map((file, i) => (
                            <div key={i} className="relative aspect-square border rounded overflow-hidden">
                              <img src={URL.createObjectURL(file)} alt="" className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Personal Photo */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold">Add a photo to include in design (Optional)</Label>
                      <div className="border border-dashed border-border/80 rounded-xl p-4 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                        <input type="file" accept="image/*" onChange={handlePersonalPhotoChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                        <div className="flex flex-col items-center justify-center space-y-1 pointer-events-none">
                          <UploadCloud className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                          <div className="text-xs font-medium">
                            {personalPhotoFile ? `Selected: ${personalPhotoFile.name}` : "Upload personal photo"}
                          </div>
                        </div>
                      </div>
                      {personalPhotoFile && (
                        <div className="flex justify-center">
                          <div className="relative w-16 h-16 border rounded overflow-hidden">
                            <img src={URL.createObjectURL(personalPhotoFile)} alt="" className="w-full h-full object-cover" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 3: Pay & Confirm */}
                {step === 3 && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-right-3 duration-200">
                    
                    <div className="bg-secondary/30 p-3.5 rounded-xl border border-border/40 text-left space-y-1.5">
                      <h4 className="font-semibold text-foreground text-xs">Order Summary:</h4>
                      <div className="grid grid-cols-2 gap-y-1 text-xs text-muted-foreground">
                        <span>Category:</span>
                        <strong className="text-foreground text-right">{planLabel}</strong>
                        <span>Creation Flow:</span>
                        <strong className="text-foreground text-right">
                          {flowPath === "describe" ? "Describe Details" : "Direct Callback"}
                        </strong>
                        <span>Confirm Amount:</span>
                        <strong className="text-foreground text-right text-primary font-bold">₹{planAmount}</strong>
                      </div>
                    </div>

                    <div className="space-y-3 text-center">
                      <p className="text-xs font-medium text-foreground">
                        Scan to pay <span className="font-bold text-primary">₹{planAmount}</span> via UPI
                      </p>
                      
                      <div className="mx-auto w-36 h-36 border p-1 bg-white rounded-xl shadow-sm flex items-center justify-center">
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(
                            `upi://pay?pa=7261994009@ptyes&pn=ItsYourWallpaper&am=${planAmount}&cu=INR&tn=ItsYourWallpaper_${planLabel.replace(/\s+/g, '_')}`
                          )}`} 
                          alt="UPI Payment QR Code" 
                          className="w-full h-full"
                        />
                      </div>
                      
                      <a
                        href={`upi://pay?pa=7261994009@ptyes&pn=ItsYourWallpaper&am=${planAmount}&cu=INR&tn=ItsYourWallpaper_${planLabel.replace(/\s+/g, '_')}`}
                        className="w-full max-w-xs mx-auto flex items-center justify-center h-9 px-4 rounded-full bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold transition-all border border-border/40"
                      >
                        Pay Directly via UPI App (Mobile)
                      </a>
                    </div>

                    <div className="border-t border-border/40 pt-4 text-left space-y-4">
                      <FormField control={form.control} name="upiSenderInfo" render={({ field }) => (
                        <FormItem>
                          <FormLabel>UPI ID or Number used for Payment</FormLabel>
                          <p className="text-[10px] text-muted-foreground mb-1">Enter your UPI ID or phone number from which you completed the payment.</p>
                          <FormControl>
                            <Input placeholder="e.g. 9876543210 or name@upi" className="bg-background" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />

                      <div className="space-y-1.5">
                        <Label className="text-xs">OR: Upload Payment Screenshot</Label>
                        <div className="border border-dashed border-border/80 rounded-xl p-3.5 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                          <input type="file" accept="image/*" onChange={handlePaymentScreenshotChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                          <div className="flex flex-col items-center justify-center space-y-1 pointer-events-none">
                            <UploadCloud className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                            <div className="text-xs font-semibold">
                              {paymentScreenshotFile ? `Screenshot: ${paymentScreenshotFile.name}` : "Upload payment screenshot"}
                            </div>
                          </div>
                        </div>
                        {paymentScreenshotFile && (
                          <div className="flex justify-center mt-1">
                            <div className="relative w-14 h-14 border rounded overflow-hidden">
                              <img src={URL.createObjectURL(paymentScreenshotFile)} alt="" className="w-full h-full object-cover" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer Navigation */}
                <div className="flex items-center justify-between pt-4 border-t border-border/40">
                  {step > 0 ? (
                    <Button type="button" variant="outline" onClick={handleBack} className="rounded-full gap-1.5 text-xs h-9">
                      <ArrowLeft className="w-3.5 h-3.5" /> Back
                    </Button>
                  ) : <div />}

                  {step < 3 ? (
                    <Button 
                      type="button" 
                      onClick={handleNext} 
                      disabled={step === 1 && flowPath === null}
                      className="rounded-full gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground text-xs h-9"
                    >
                      Next <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  ) : (
                    <Button 
                      type="submit" 
                      className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 text-xs h-9"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Placing Order..." : "Confirm & Submit"}
                    </Button>
                  )}
                </div>

              </form>
            </Form>
          </div>
        )}
      </div>
    </div>
  );
}
