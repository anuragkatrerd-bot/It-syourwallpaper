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
import { UploadCloud, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useAuth, mockGoogleSignIn } from "@/context/AuthContext";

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

type FormValues = z.infer<typeof formSchema>;

const STEPS = [
  { label: "About You", fields: ["fullName", "email", "whatsapp"] as const },
  { label: "Your Device", fields: ["deviceType", "orientation"] as const },
  { label: "The Vision", fields: ["mind", "feel", "remind", "colors", "avoid"] as const },
  { label: "References", fields: ["consent"] as const },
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

export function RequestForm() {
  const { user, signIn } = useAuth();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [step, setStep] = useState(0);
  const [filenames, setFilenames] = useState<string[]>([]);

  const form = useForm<FormValues>({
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

  const onSubmit = (values: FormValues) => {
    // TODO: Connect to actual backend API endpoint to save the form submission
    console.log("Form submitted:", values, "Files:", filenames);
    setIsSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const names = Array.from(e.target.files).map(file => file.name);
      setFilenames(names);
    }
  };

  const handleNext = async () => {
    const fieldsToValidate = STEPS[step].fields as (keyof FormValues)[];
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
              onClick={() => { setIsSubmitted(false); setStep(0); form.reset(); setFilenames([]); }}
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
                        onClick={() => mockGoogleSignIn(signIn)}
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

              {/* Step 1: Device */}
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <FormField control={form.control} name="deviceType" render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Device Type</FormLabel>
                        <FormControl>
                          <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-2">
                            {[["mobile", "Mobile"], ["desktop", "Desktop / Laptop"], ["tablet", "Tablet"], ["both", "Multiple Devices"]].map(([val, label]) => (
                              <FormItem key={val} className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value={val} /></FormControl>
                                <FormLabel className="font-normal cursor-pointer">{label}</FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="orientation" render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Orientation</FormLabel>
                        <FormControl>
                          <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-2">
                            {[["portrait", "Portrait (Vertical)"], ["landscape", "Landscape (Horizontal)"], ["square", "Square"]].map(([val, label]) => (
                              <FormItem key={val} className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value={val} /></FormControl>
                                <FormLabel className="font-normal cursor-pointer">{label}</FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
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

              {/* Step 3: References + Consent */}
              {step === 3 && (
                <div className="space-y-6 animate-in fade-in-0 slide-in-from-right-4 duration-300">
                  <div className="space-y-3">
                    <Label>Upload reference images <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                    <div className="border-2 border-dashed border-border/80 rounded-xl p-8 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        data-testid="input-references"
                      />
                      <div className="flex flex-col items-center justify-center space-y-3 pointer-events-none">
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

                  <div className="space-y-3">
                    <Label>Upload your own photo <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                    <div className="border-2 border-dashed border-border/80 rounded-xl p-6 text-center bg-background hover:bg-secondary/20 transition-colors relative cursor-pointer group">
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        data-testid="input-personal-photo"
                      />
                      <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                        <UploadCloud className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                        <div className="text-sm font-medium">Add a personal photo</div>
                        <div className="text-xs text-muted-foreground">Kept strictly private</div>
                      </div>
                    </div>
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
                  >
                    Submit My Vision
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
