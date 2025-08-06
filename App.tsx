import React from 'react';

const App: React.FC = () => {
  return (
    <main className="bg-gray-900 min-h-screen flex flex-col items-center text-white p-4 sm:p-8 font-sans">
      <div className="text-center max-w-5xl w-full flex flex-col items-center">
        
        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500">
            5 Best Scan-to-BIM Companies in the USA for Precision As-Built Modeling
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-10 max-w-3xl">
          Top Firms Delivering Accurate As-Built BIM Models Across the U.S.
        </p>

        {/* Banner Image */}
        <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/20 transform hover:scale-105 transition-transform duration-500 ease-in-out">
          <img
            src="/5-best-scan-to-bim-companies-in-the-usa-for-precision-as-built-modeling-compressed.jpg"
            alt="Modern sustainable building with a green roof and solar panels"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Section */}
        <article className="max-w-4xl w-full text-left mt-16 text-gray-300 space-y-8 text-lg leading-relaxed">
          <p className="text-xl text-gray-200">
            As-built accuracy is critical for renovation, retrofit, and facility management projects. Scan-to-BIM bridges the gap between reality and digital design by converting laser-scanned point clouds into intelligent 3D models. In the USA, five firms HDR, WSP, Tesla Outsourcing Services, Jacobs, and AECOM have emerged as leaders in scan-to-BIM for their precision workflows, technological expertise, and robust quality assurance. This post explains what scan-to-BIM is, why it matters, how to choose a partner, and what makes these five firms stand out.
          </p>

          {/* Section 1 */}
          <section>
            <h2 className="text-3xl font-bold mt-12 mb-6 border-b-2 border-purple-500 pb-2 text-gray-100">1. Introduction</h2>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">1.1 What Is Scan-to-BIM and Why Does It Matter for As-Built Modeling</h3>
            <p>Scan-to-BIM uses laser scanners or LiDAR to capture millions of points representing a building’s surfaces. These point clouds are cleaned, registered, and converted into BIM objects walls, floors, pipes, ducts within software like Revit. The result is an as-built BIM model that reflects real conditions with millimeter-scale accuracy, critical for renovation, heritage preservation, and facilities management.</p>
            
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">1.2 Key Benefits: Precision, Time Savings, Risk Reduction</h3>
            <ul className="list-disc list-inside ml-4 mb-4 space-y-2">
              <li><strong>Precision:</strong> Laser scanning captures geometry far more accurately than manual surveys.</li>
              <li><strong>Time Savings:</strong> Automated point-cloud-to-BIM workflows accelerate model creation.</li>
              <li><strong>Risk Reduction:</strong> Early clash detection and verification minimize costly surprises during construction.</li>
            </ul>

            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">Purpose: Profiling Five Top USA Firms</h3>
            <p>We examine five premier scan-to-BIM companies:</p>
            <ul className="list-disc list-inside ml-4 mb-4 space-y-2">
                <li>HDR</li>
                <li>WSP</li>
                <li>Tesla Outsourcing Services</li>
                <li>Jacobs</li>
                <li>AECOM</li>
            </ul>
            <p>Each boasts nationwide coverage, advanced capabilities, and proven case studies.</p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-3xl font-bold mt-12 mb-6 border-b-2 border-purple-500 pb-2 text-gray-100">2. The Rise of Scan-to-BIM in the USA</h2>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">2.1 Evolution from Manual Surveys to Laser Scanning and Point Clouds</h3>
            <p>Traditional survey methods relied on tape measures and total stations, producing sparse data. Since the 2010s, laser scanners and drones equipped with LiDAR have enabled rapid, comprehensive point-cloud capture, ushering in scan-to-BIM workflows.</p>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">2.2 How Scan-to-BIM Enhances Workflows and Design Accuracy</h3>
            <p>By integrating reality capture with BIM:</p>
             <ul className="list-disc list-inside ml-4 mb-4 space-y-2">
                <li>Designers work from accurate as-built models rather than assumptions.</li>
                <li>Clash detection between new and existing systems occurs in digital space.</li>
                <li>Renovation and retrofit plans are based on validated geometry.</li>
            </ul>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">2.3 Common Applications</h3>
            <ul className="list-disc list-inside ml-4 mb-4 space-y-2">
                <li><strong>Historic preservation:</strong> Documenting heritage facades and interiors.</li>
                <li><strong>Mechanical/Electrical/Plumbing (MEP) coordination:</strong> Capturing complex service routes.</li>
                <li><strong>Infrastructure retrofit:</strong> Airports, hospitals, and industrial plants rely on precise as-built models.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-3xl font-bold mt-12 mb-6 border-b-2 border-purple-500 pb-2 text-gray-100">3. Selection Criteria for Best Scan-to-BIM Companies</h2>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">3.1 Accuracy and Tolerance Standards</h3>
            <p>Top firms maintain sub-millimeter registration accuracy and validate point-cloud alignment against control points.</p>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">3.2 Software Expertise</h3>
            <p>Proficiency in Revit, AutoCAD, Leica Cyclone, and Trimble RealWorks ensures smooth point-cloud processing and model creation.</p>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">3.3 Turnaround and Deliverables</h3>
            <p>Leading companies offer fast turnaround times, delivering 2D as-built drawings, 3D Revit models, and COBie-ready datasets.</p>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">3.4 Geographic Coverage and Scalability</h3>
            <p>Nationwide service centers and remote collaboration capabilities allow firms to scale from small buildings to multi-campus projects.</p>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">3.5 Quality Assurance Protocols</h3>
            <p>Robust QA/QC cloud-to-cloud comparison, deviation analysis, and internal audits guarantee model integrity.</p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-3xl font-bold mt-12 mb-6 border-b-2 border-purple-500 pb-2 text-gray-100">4. Profiles of Leading USA Scan-to-BIM Firms</h2>
            
            {/* HDR */}
            <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-4 text-indigo-400">4.1<a href="https://www.hok.com/"> HDR</a> </h3>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.1.1 Company Overview and Nationwide Presence</h4>
                <p>HDR’s scanning teams operate across all 50 states, supporting infrastructure, healthcare, and commercial sectors.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.1.2 Scan-to-BIM Workflow</h4>
                <p>On-site scanning with tripod and mobile units, point-cloud cleaning in Cyclone, and Revit modeling by dedicated BIM specialists.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.1.3 Advanced Capabilities</h4>
                <p>Integration with GIS platforms, digital twins for asset management, and BIM for large infrastructure projects.</p>
                Visit: 
            </div>

            {/* WSP */}
            <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-4 text-indigo-400">4.2 <a href="https://www.wsp.com/en-us/"> WSP</a> </h3>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.2.1 Overview and Global-Local Operations</h4>
                <p>WSP combines global technical standards with local scanning teams, ensuring consistency and responsiveness.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.2.2 Core Services</h4>
                <p>Laser scanning, CAD-to-BIM conversion, and detailed MEP coordination within Revit.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.2.3 Advanced Offerings</h4>
                <p>VR model visualization, automated clash detection, and AI-driven point-cloud feature extraction.</p>
              
            </div>

             {/* Tesla Outsourcing Services */}
            <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-4 text-indigo-400">4.3 <a href="https://www.teslaoutsourcingservices.com/"> Tesla Outsourcing Services</a></h3>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.3.1 Background and US Service Centers</h4>
                <p>Tesla Outsourcing has dedicated scanning crews in major U.S. regions, plus global experts for round-the-clock processing.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.3.2 Core Services</h4>
                <p>Portable scanner deployments, point-cloud registration, and creation of intelligent 3D Revit models.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.3.3 Advanced Offerings</h4>
                <p>4D scheduling integration, COBie deliverables for facility managers, and service-themed as-built heat maps.</p>
            </div>

            {/* Jacobs */}
            <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-4 text-indigo-400">4.4 <a href="https://www.jacobs.com/"> Jacobs</a> </h3>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.4.1 Firm Profile and Cross-Industry Expertise</h4>
                <p>Jacobs leverages its engineering and architectural background to deliver scan-to-BIM solutions spanning campuses, utilities, and commercial buildings.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.4.2 Scan-to-BIM Offerings</h4>
                <p>Structural, architectural, and MEP modeling with strict LOD management to match project phases.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.4.3 Advanced Capabilities</h4>
                <p>Tight integration between GIS and BIM, cloud collaboration platforms, and real-time model updates.</p>
            </div>
            
            {/* AECOM */}
            <div className="mt-8">
                <h3 className="text-2xl font-semibold mb-4 text-indigo-400">4.5 <a href="https://aecom.com/"> AECOM</a> </h3>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.5.1 Global Engineering Giant with US Labs</h4>
                <p>AECOM’s reality-capture labs across the US support in-field scanning teams and centralized processing.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.5.2 Services</h4>
                <p>Turnkey scan-to-BIM, drone-based LiDAR, and comprehensive reality-capture solutions.</p>
                <h4 className="text-xl font-semibold mt-6 mb-3 text-gray-200">4.5.3 Advanced Offerings</h4>
                <p>Digital twin platforms for asset lifecycle management and integration with IoT sensor data.</p>
            </div>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-3xl font-bold mt-12 mb-6 border-b-2 border-purple-500 pb-2 text-gray-100">5. Comparative Analysis</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse mt-8 mb-4">
                <thead className="bg-gray-800 text-gray-100">
                  <tr>
                    <th className="p-3 border border-gray-600">Feature</th>
                    <th className="p-3 border border-gray-600">HDR</th>
                    <th className="p-3 border border-gray-600">WSP</th>
                    <th className="p-3 border border-gray-600">Tesla Outsourcing</th>
                    <th className="p-3 border border-gray-600">Jacobs</th>
                    <th className="p-3 border border-gray-600">AECOM</th>
                  </tr>
                </thead>
                <tbody className="bg-gray-800/50">
                  <tr>
                    <td className="p-3 border border-gray-600 font-semibold">Scanning Equipment</td>
                    <td className="p-3 border border-gray-600">Tripod/mobile</td>
                    <td className="p-3 border border-gray-600">Tripod/mobile</td>
                    <td className="p-3 border border-gray-600">Portable/mobile</td>
                    <td className="p-3 border border-gray-600">Tripod/mobile</td>
                    <td className="p-3 border border-gray-600">Drone/LiDAR</td>
                  </tr>
                  <tr className="bg-gray-800">
                    <td className="p-3 border border-gray-600 font-semibold">Software</td>
                    <td className="p-3 border border-gray-600">Cyclone, Revit</td>
                    <td className="p-3 border border-gray-600">RealWorks, Revit</td>
                    <td className="p-3 border border-gray-600">Revit, Cyclone</td>
                    <td className="p-3 border border-gray-600">Cyclone, GIS</td>
                    <td className="p-3 border border-gray-600">Revit, Reality Capture</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-gray-600 font-semibold">Turnaround</td>
                    <td className="p-3 border border-gray-600">2–4 weeks</td>
                    <td className="p-3 border border-gray-600">3–5 weeks</td>
                    <td className="p-3 border border-gray-600">1–3 weeks</td>
                    <td className="p-3 border border-gray-600">2–4 weeks</td>
                    <td className="p-3 border border-gray-600">3–6 weeks</td>
                  </tr>
                  <tr className="bg-gray-800">
                    <td className="p-3 border border-gray-600 font-semibold">Deliverables</td>
                    <td className="p-3 border border-gray-600">2D/3D/COBie</td>
                    <td className="p-3 border border-gray-600">2D/3D/VR</td>
                    <td className="p-3 border border-gray-600">2D/3D/4D/COBie</td>
                    <td className="p-3 border border-gray-600">2D/3D/LOD</td>
                    <td className="p-3 border border-gray-600">3D/digital twin</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-gray-600 font-semibold">QA/QC</td>
                    <td className="p-3 border border-gray-600">Cloud compare</td>
                    <td className="p-3 border border-gray-600">Deviation analysis</td>
                    <td className="p-3 border border-gray-600">Automated checks</td>
                    <td className="p-3 border border-gray-600">Model audits</td>
                    <td className="p-3 border border-gray-600">Sensor validation</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-gray-400">Pricing typically ranges from $0.15–$0.35 per square foot, hourly rates of $150–$250, or project-based fixed packages. All five firms adhere to E57 and ASME B31.3 data standards for point cloud and BIM deliverables.</p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-3xl font-bold mt-12 mb-6 border-b-2 border-purple-500 pb-2 text-gray-100">6. Best Practices for Scan-to-BIM Projects</h2>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">6.1 Pre-Scan Planning</h3>
            <ul className="list-disc list-inside ml-4 mb-4 space-y-2">
              <li>Define control points and georeferencing strategy.</li>
              <li>Survey site obstacles in advance and ensure line-of-sight for scanners.</li>
            </ul>
             <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">6.2 Data Processing Tips</h3>
            <ul className="list-disc list-inside ml-4 mb-4 space-y-2">
              <li>Use noise-reduction filters in Cyclone or RealWorks.</li>
              <li>Register scans with overlapping targets, then refine alignment via cloud-to-cloud methods.</li>
            </ul>
             <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">6.3 Model Creation</h3>
            <ul className="list-disc list-inside ml-4 mb-4 space-y-2">
              <li>Choose an appropriate LOD (e.g., LOD 200 for schematic, LOD 300 for construction).</li>
              <li>Reference industry standards (US National BIM Standard—NBIMS) for model attributes.</li>
            </ul>
             <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">6.4 Coordination and Validation</h3>
            <ul className="list-disc list-inside ml-4 mb-4 space-y-2">
              <li>Run clash detection early between the as-built and proposed models.</li>
              <li>Share deviation reports with stakeholders and iterate until tolerances meet requirements.</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-3xl font-bold mt-12 mb-6 border-b-2 border-purple-500 pb-2 text-gray-100">7. Future Trends in Scan-to-BIM</h2>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">7.1 AI-Driven Classification and Automated Modeling</h3>
            <p>Machine learning will classify point clouds by object type and automatically generate BIM elements.</p>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">7.2 Mobile Scanning and Real-Time Updates</h3>
            <p>Handheld scanners and tablets will allow on-site model viewing and immediate BIM updates.</p>
            <h3 className="text-2xl font-semibold mt-8 mb-4 text-indigo-400">7.3 Integration with IoT for Dynamic Digital Twins</h3>
            <p>Linking sensor data to as-built models will create living digital twins that monitor structural health and energy use.</p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-3xl font-bold mt-12 mb-6 border-b-2 border-purple-500 pb-2 text-gray-100">8. Conclusion</h2>
            <p>Scan-to-BIM has become indispensable for precise as-built modeling in renovation, heritage preservation, and complex retrofits. HDR, WSP, Tesla Outsourcing Services, Jacobs, and AECOM each offer robust workflows, advanced technologies, and proven quality assurance. By understanding the selection criteria, embracing best practices, and spotting emerging trends, project teams can choose the right partner, align scope with budget, and achieve data-driven, risk-free outcomes. As scan-to-BIM continues to evolve, its role in delivering accurate, efficient, and sustainable projects will only grow stronger.</p>
          </section>

        </article>
      </div>
    </main>
  );
};

export default App;