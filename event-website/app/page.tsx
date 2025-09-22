import Navbar from "@/components/navbar"
import ImageCarousel from "@/components/image-carousel"
import Footer from "@/components/footer"
import WillayaEventBrowser from "@/components/willaya-event-browser" // Import the new component
import Overview from "@/components/overview"
import PopularPlaces from "@/components/popular-places" // Import the new PopularPlaces component
import ScrollToTopButton from "@/components/scroll-to-top-button" // Import the new component
import './../styles/animations.css'
import FeatureBoxes from "@/components/feature-boxes"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-white text-foreground">
        <section className="w-full relative ">
          <ImageCarousel/>
        </section>

        <WillayaEventBrowser />

        <PopularPlaces />

        <FeatureBoxes />

        <Overview />
      </main>
      <Footer />
      <ScrollToTopButton /> {/* Add the scroll to top button here */}
    </div>
  )
}
