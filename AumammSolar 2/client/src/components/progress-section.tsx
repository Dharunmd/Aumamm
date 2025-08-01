import { TrendingUp, Lightbulb, Cloud } from "lucide-react";

export default function ProgressSection() {
  return (
    <section id="progress" className="py-20 bg-gradient-to-br from-slate-50 to-sage/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-forest mb-4">Development Progress</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Follow our journey from concept to prototype as we refine the technology and push the boundaries of sustainable energy.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Progress Entry 1 */}
          <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300" 
              alt="Laboratory research equipment and setup" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-sage/20 text-sage px-3 py-1 rounded-full text-sm font-medium">Week 12</span>
                <span className="text-gray-500 text-sm">March 15, 2024</span>
              </div>
              <h3 className="text-xl font-semibold text-forest mb-3">Dye Extraction Breakthrough</h3>
              <p className="text-gray-600 mb-4">Successfully extracted luminescent compounds from beetroot and spinach waste with 40% improved efficiency.</p>
              <div className="flex items-center text-sm text-gray-500">
                <TrendingUp size={16} className="mr-2" />
                <span>Efficiency: +40%</span>
              </div>
            </div>
          </article>

          {/* Progress Entry 2 */}
          <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300" 
              alt="Solar panel prototype testing in laboratory" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-ocean/20 text-ocean px-3 py-1 rounded-full text-sm font-medium">Week 18</span>
                <span className="text-gray-500 text-sm">April 28, 2024</span>
              </div>
              <h3 className="text-xl font-semibold text-forest mb-3">First Prototype Complete</h3>
              <p className="text-gray-600 mb-4">Assembled our first full-scale prototype panel. Initial tests show promising results in low-light conditions.</p>
              <div className="flex items-center text-sm text-gray-500">
                <Lightbulb size={16} className="mr-2" />
                <span>Output: 85W peak</span>
              </div>
            </div>
          </article>

          {/* Progress Entry 3 */}
          <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=300" 
              alt="Sustainable energy research and development" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-sunshine/30 text-forest px-3 py-1 rounded-full text-sm font-medium">Week 24</span>
                <span className="text-gray-500 text-sm">June 10, 2024</span>
              </div>
              <h3 className="text-xl font-semibold text-forest mb-3">Cloudy Day Performance</h3>
              <p className="text-gray-600 mb-4">Achieved 60% efficiency on overcast days - a major milestone for reliable renewable energy generation.</p>
              <div className="flex items-center text-sm text-gray-500">
                <Cloud size={16} className="mr-2" />
                <span>Cloudy efficiency: 60%</span>
              </div>
            </div>
          </article>
        </div>

        {/* Timeline Visualization */}
        <div className="mt-16 bg-white rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-forest mb-8 text-center">Development Timeline</h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-0.5 h-full w-1 bg-sage"></div>
            <div className="space-y-12">
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <h4 className="font-semibold text-forest">Research Phase</h4>
                  <p className="text-gray-600 text-sm">Initial concept and feasibility studies</p>
                </div>
                <div className="w-4 h-4 bg-sage rounded-full border-4 border-white shadow-lg"></div>
                <div className="w-1/2 pl-8">
                  <span className="text-sage font-medium">Q1 2024</span>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <span className="text-ocean font-medium">Q2 2024</span>
                </div>
                <div className="w-4 h-4 bg-ocean rounded-full border-4 border-white shadow-lg"></div>
                <div className="w-1/2 pl-8">
                  <h4 className="font-semibold text-forest">Prototype Development</h4>
                  <p className="text-gray-600 text-sm">First working prototypes and testing</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <h4 className="font-semibold text-forest">Optimization</h4>
                  <p className="text-gray-600 text-sm">Performance improvements and scaling</p>
                </div>
                <div className="w-4 h-4 bg-sunshine border-4 border-white shadow-lg rounded-full"></div>
                <div className="w-1/2 pl-8">
                  <span className="text-forest font-medium">Q3 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
