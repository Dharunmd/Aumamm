import { CheckCircle, AlertTriangle, FlaskConical, Recycle, Atom } from "lucide-react";

export default function DIYSection() {
  return (
    <section id="diy" className="py-20 bg-gradient-to-br from-forest/5 to-sage/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-forest mb-4">DIY Guide for Students</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Build your own vegetable-based solar panel with this step-by-step guide designed for educational exploration.
          </p>
        </div>

        {/* Materials List */}
        <div className="bg-white rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-semibold text-forest mb-6">Materials Needed</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-ocean mb-4">Organic Materials</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="text-sage mr-3" size={20} />
                  Fresh spinach leaves (100g)
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-sage mr-3" size={20} />
                  Beetroot peels (50g)
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-sage mr-3" size={20} />
                  Titanium dioxide powder
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-sage mr-3" size={20} />
                  Iodine solution
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-ocean mb-4">Equipment</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <CheckCircle className="text-sage mr-3" size={20} />
                  Glass slides (2 pieces)
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-sage mr-3" size={20} />
                  Conductive wire
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-sage mr-3" size={20} />
                  Multimeter
                </li>
                <li className="flex items-center">
                  <CheckCircle className="text-sage mr-3" size={20} />
                  Small LED light
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="space-y-8">
          <div className="bg-white rounded-2xl p-8 flex items-start space-x-6">
            <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold">1</span>
            </div>
            <div className="flex-1">
              <h4 className="text-xl font-semibold text-forest mb-3">Extract Natural Dyes</h4>
              <p className="text-gray-600 mb-4">
                Crush spinach leaves and beetroot peels separately. Soak in ethanol for 24 hours to extract chlorophyll and betalain pigments. Filter the solutions to remove solid particles.
              </p>
              <div className="bg-sage/10 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle size={16} className="text-sage mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">
                    <strong>Safety Tip:</strong> Always wear gloves and work in a well-ventilated area when handling chemical solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 flex items-start space-x-6">
            <div className="w-12 h-12 bg-ocean rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold">2</span>
            </div>
            <div className="flex-1">
              <h4 className="text-xl font-semibold text-forest mb-3">Prepare TiO₂ Paste</h4>
              <p className="text-gray-600 mb-4">
                Mix titanium dioxide powder with water to create a thin paste. This will serve as the semiconductor layer that converts light into electrical current.
              </p>
              <div className="bg-ocean/10 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle size={16} className="text-ocean mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">
                    <strong>Pro Tip:</strong> The paste should have the consistency of toothpaste for optimal application.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 flex items-start space-x-6">
            <div className="w-12 h-12 bg-sunshine rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-forest font-bold">3</span>
            </div>
            <div className="flex-1">
              <h4 className="text-xl font-semibold text-forest mb-3">Assemble the Cell</h4>
              <p className="text-gray-600 mb-4">
                Apply TiO₂ paste to one glass slide. Soak in dye solution for 10 minutes. Place second slide on top with iodine solution between them. Connect wires to create circuit.
              </p>
              <div className="bg-sunshine/20 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle size={16} className="text-forest mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">
                    <strong>Important:</strong> Ensure proper contact between all layers for optimal electron flow.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 flex items-start space-x-6">
            <div className="w-12 h-12 bg-forest rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold">4</span>
            </div>
            <div className="flex-1">
              <h4 className="text-xl font-semibold text-forest mb-3">Test Your Panel</h4>
              <p className="text-gray-600 mb-4">
                Connect your solar cell to a multimeter and expose it to bright light. Measure the voltage output. Try connecting multiple cells in series to power an LED.
              </p>
              <div className="bg-forest/10 p-4 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle size={16} className="text-forest mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">
                    <strong>Expected Results:</strong> Your cell should generate 0.4-0.7V in bright light conditions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Educational Goals */}
        <div className="mt-16 bg-white rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-forest mb-6 text-center">Learning Objectives</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-sage/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Atom className="text-sage" size={32} />
              </div>
              <h4 className="font-semibold text-forest mb-2">Physics Concepts</h4>
              <p className="text-gray-600 text-sm">Understand photovoltaic effect and electron movement in semiconductors</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-ocean/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FlaskConical className="text-ocean" size={32} />
              </div>
              <h4 className="font-semibold text-forest mb-2">Chemistry Learning</h4>
              <p className="text-gray-600 text-sm">Explore natural dyes and their molecular properties</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-sunshine/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Recycle className="text-forest" size={32} />
              </div>
              <h4 className="font-semibold text-forest mb-2">Sustainability</h4>
              <p className="text-gray-600 text-sm">Learn about renewable energy and waste reduction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
