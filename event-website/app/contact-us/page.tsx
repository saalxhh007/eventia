import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react"
import Link from "next/link"

export default function ContactUsPage() {
  const faqs = [
    {
      question: "How do I book a venue for my event?",
      answer:
        "You can browse available venues on our 'Explore' page, filter by your preferences, and then contact the venue directly through their listing page or submit an inquiry via our platform.",
    },
    {
      question: "Can I list my event venue on your website?",
      answer:
        "Yes, we welcome new partners! Please visit our 'Partner with Us' section (coming soon) or contact us directly to discuss listing your venue.",
    },
    {
      question: "What types of events can I organize through your platform?",
      answer:
        "Our platform supports a wide range of events including weddings, birthday parties, corporate conferences, exhibitions, concerts, and more.",
    },
    {
      question: "Is there a fee to use your service?",
      answer:
        "Browsing events and venues is free for users. Fees may apply for premium listings or specific services, which will be clearly communicated.",
    },
    {
      question: "How can I get support if I have an issue?",
      answer:
        "You can reach out to us using the contact form on this page, or call us directly during business hours. Our team is ready to assist you.",
    },
  ]
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-white text-foreground py-1 md:py-9 lg:py-12">
        <div className="container px-4 md:px-6">
          <section className="text-center mb-12 space-y-4">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Contact Us</h1>
            <p className="max-w-[800px] mx-auto text-muted-foreground md:text-lg">
              Have questions or need assistance? Reach out to us!
            </p>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <Card className="bg-[#F6F4E6] text-card-foreground border-custom-dark-teal shadow-lg rounded-xl p-6">
              <CardHeader>
                <CardTitle className="text-2xl font-bold mb-4">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your Name" className="bg-input border-custom-dark-teal" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@example.com"
                      className="bg-input border-custom-dark-teal"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      placeholder="Regarding your service..."
                      className="bg-input border-custom-dark-teal"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Type your message here."
                      rows={5}
                      className="bg-input border-custom-dark-teal"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Submit Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information & Social Media */}
            <div className="flex flex-col gap-8">
              <Card className="bg-card text-card-foreground border-custom-dark-teal shadow-lg rounded-xl p-6">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold mb-4">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <p className="text-muted-foreground">info@eventmanager.com</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <p className="text-muted-foreground">+213 555 123 456</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <p className="text-muted-foreground">123 Event Plaza, Algiers, Algeria</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card text-card-foreground border-custom-dark-teal shadow-lg rounded-xl p-6">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold mb-4">Connect With Us</CardTitle>
                </CardHeader>
                <CardContent className="flex gap-6">
                  <Link href="#" className="text-foreground hover:text-primary transition-colors">
                    <Facebook className="h-8 w-8" />
                    <span className="sr-only">Facebook</span>
                  </Link>
                  <Link href="#" className="text-foreground hover:text-primary transition-colors">
                    <Twitter className="h-8 w-8" />
                    <span className="sr-only">Twitter</span>
                  </Link>
                  <Link href="#" className="text-foreground hover:text-primary transition-colors">
                    <Linkedin className="h-8 w-8" />
                    <span className="sr-only">LinkedIn</span>
                  </Link>
                  {/* Add more social media links as needed */}
                </CardContent>
              </Card>
            </div>
          </div>

          <section>
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-custom-dark-teal">
                  <AccordionTrigger className="text-lg font-medium text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
