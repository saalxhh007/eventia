import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image" // Import Image component
import './../styles/animations.css'

// Mock testimonial data with placeName and placeAvatar
const testimonials = [
  {
    name: "Amina B.",
    rating: 5,
    commentary:
      "Absolutely stunning venue! Our wedding was a dream come true. The staff were incredibly helpful and the atmosphere was perfect.",
    location: "Algiers",
    placeName: "Florida Palace",
    placeAvatar: "/placeholder.svg?height=40&width=40&text=FP",
  },
  {
    name: "Karim D.",
    rating: 4,
    commentary:
      "Hosted my birthday party here and it was fantastic. Great space, good sound system, and easy to work with the management. Highly recommend!",
    location: "Oran",
    placeName: "Le Grand Salon",
    placeAvatar: "/placeholder.svg?height=40&width=40&text=LS",
  },
  {
    name: "Fatima Z.",
    rating: 5,
    commentary:
      "Attended a conference and was very impressed. The facilities are modern and well-maintained. Highly recommend for professional events.",
    location: "Constantine",
    placeName: "Constantine Convention Center",
    placeAvatar: "/placeholder.svg?height=40&width=40&text=CCC",
  },
  {
    name: "Omar S.",
    rating: 4,
    commentary:
      "A wonderful place for family gatherings. The ambiance was lovely and the service was attentive. We had a memorable time.",
    location: "Tlemcen",
    placeName: "Dar El Hana",
    placeAvatar: "/placeholder.svg?height=40&width=40&text=DH",
  },
  {
    name: "Lila M.",
    rating: 5,
    commentary:
      "The best party venue! Everything was perfectly organized, from catering to decorations. Our guests loved it.",
    location: "Algiers",
    placeName: "The Oasis Hall",
    placeAvatar: "/placeholder.svg?height=40&width=40&text=OH",
  },
  {
    name: "Yacine K.",
    rating: 3,
    commentary:
      "Decent place for a small event. Some minor issues with parking, but overall a good experience. Could improve on accessibility.",
    location: "Sétif",
    placeName: "Sétif Event Space",
    placeAvatar: "/placeholder.svg?height=40&width=40&text=SES",
  },
]

export default function Overview() {
  return (
    <section className="py-12 block w-full text-foreground">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">What People Said</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A vibrant tapestry of voices sharing their thoughts, experiences, and insights.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card text-card-foreground border-custom-dark-teal rounded-xl h-full flex flex-col shadow-md" // Added shadow-md, removed dynamic background
            >
              <CardHeader>
                <CardTitle className="text-foreground">{testimonial.name}</CardTitle>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < testimonial.rating ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <p className="text-muted-foreground mb-4 text-sm italic">"{testimonial.commentary}"</p>
                <div className="flex items-center gap-2 mt-auto">
                  <Image
                    src={testimonial.placeAvatar || "/placeholder.svg"}
                    width={40}
                    height={40}
                    alt={`${testimonial.placeName} avatar`}
                    className="rounded-full object-cover"
                  />
                  <p className="text-xs text-foreground font-semibold">
                    {testimonial.placeName} ({testimonial.location})
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
