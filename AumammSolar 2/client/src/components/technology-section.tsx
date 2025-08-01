import { Sprout, FlaskConical, Zap, TrendingUp } from "lucide-react";

export default function TechnologySection() {
  return (
    <section id="technology" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-forest mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our innovative process transforms organic waste into high-efficiency solar collectors using natural dyes and luminescent materials.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-sage/10 to-forest/5 p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mx-auto mb-6">
              <Sprout className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-semibold text-forest mb-4">1. Waste Collection</h3>
            <p className="text-gray-600">Fruit and vegetable waste is collected and processed to extract natural dyes and organic compounds.</p>
          </div>
          <div className="bg-gradient-to-br from-ocean/10 to-sage/5 p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-ocean rounded-full flex items-center justify-center mx-auto mb-6">
              <FlaskConical className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-semibold text-forest mb-4">2. Dye Extraction</h3>
            <p className="text-gray-600">Natural pigments are refined into luminescent materials that can capture UV light efficiently.</p>
          </div>
          <div className="bg-gradient-to-br from-sunshine/20 to-ocean/10 p-8 rounded-2xl text-center">
            <div className="w-16 h-16 bg-sunshine rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="text-forest" size={32} />
            </div>
            <h3 className="text-2xl font-semibold text-forest mb-4">3. Panel Assembly</h3>
            <p className="text-gray-600">Luminescent resin panels are created with edge-mounted photovoltaic cells for electricity generation.</p>
          </div>
        </div>

        {/* Technical Diagram */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-semibold text-forest mb-8 text-center">System Architecture</h3>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-sage rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-semibold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-forest">UV Light Capture</h4>
                  <p className="text-gray-600 text-sm">Natural dyes absorb UV radiation across the entire panel surface</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-ocean rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-semibold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-forest">Light Concentration</h4>
                  <p className="text-gray-600 text-sm">Luminescent materials direct light to panel edges</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-sunshine rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-forest font-semibold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-forest">Electricity Generation</h4>
                  <p className="text-gray-600 text-sm">Edge-mounted PV cells convert concentrated light to electricity</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Solar technology diagram and components" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center shadow-sm">
            <div className="text-3xl font-bold text-sage mb-2">12%</div>
            <div className="text-sm text-gray-600">Energy Efficiency</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center shadow-sm">
            <div className="text-3xl font-bold text-ocean mb-2">25</div>
            <div className="text-sm text-gray-600">Year Lifespan</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center shadow-sm">
            <div className="text-3xl font-bold text-forest mb-2">60%</div>
            <div className="text-sm text-gray-600">Cloudy Day Output</div>
          </div>
          <div className="bg-white border border-gray-200 p-6 rounded-xl text-center shadow-sm">
            <div className="text-3xl font-bold text-forest mb-2">100%</div>
            <div className="text-sm text-gray-600">Organic Materials</div>
          </div>
        </div>
      </div>
    </section>
  );
}
