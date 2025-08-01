import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-forest/5 to-ocean/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-forest">Vegetable Waste</span><br />
                <span className="text-ocean">to Solar Energy</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Revolutionary technology that transforms fruit and vegetable waste into UV-harvesting solar panels, generating clean electricity even on cloudy days.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => scrollToSection('technology')}
                className="bg-forest text-white px-8 py-4 rounded-xl font-semibold hover:bg-forest/90 transition-colors"
              >
                Explore Technology
              </Button>
              <Button 
                onClick={() => scrollToSection('calculator')}
                variant="outline"
                className="border-2 border-forest text-forest px-8 py-4 rounded-xl font-semibold hover:bg-forest hover:text-white transition-colors"
              >
                Try Calculator
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-forest">95%</div>
                <div className="text-sm text-gray-600">Waste Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-ocean">24/7</div>
                <div className="text-sm text-gray-600">Energy Generation</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-sage">$50</div>
                <div className="text-sm text-gray-600">Cost per Panel</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Solar panel technology laboratory" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
