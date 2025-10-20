import { useState } from 'react';

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    message: ''
  });

  const [activeAccordion, setActiveAccordion] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <img 
                src="https://educational-consultation.vercel.app/images/icon/education.png" 
                alt="Education Icon" 
                className="h-10 w-10 mr-3"
              />
              <h1 className="text-2xl font-bold text-gray-900">Educational Consulting</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600">Home</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">Services</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">About</a>
              <a href="#" className="text-gray-700 hover:text-blue-600">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">Offering Services</h2>
              <p className="text-xl mb-8">Study in top global destinations with expert guidance from experienced counselors.</p>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg text-lg font-semibold">
                Schedule Free Counseling
              </button>
            </div>
            
            {/* Consultation Form */}
            <div className="bg-white text-gray-900 p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-6">Book an Consultation</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name is required"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile No. is required"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email is required"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Message is required"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <img 
              src="https://educational-consultation.vercel.app/images/icon/education.png" 
              alt="Education Icon" 
              className="h-16 w-16 mx-auto mb-4"
            />
            <p className="text-blue-600 font-semibold mb-2">WE GUIDE YOUR PATH WITH CLARITY</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-8">As a student, whether you wish to study in India or abroad</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="text-center">
              <img 
                src="https://media.istockphoto.com/id/512049844/vector/graduation-student-hat-and-diploma.jpg?s=612x612&w=0&k=20&c=AZUc7D7UXDNFr9XqZsGbfvHa9N13CG2A3K1-W3lqlO8=" 
                alt="Internship Volunteer" 
                className="w-24 h-24 mx-auto mb-4 rounded-lg"
              />
              <h6 className="font-semibold text-gray-900">Internship - Volunteer</h6>
            </div>
            <div className="text-center">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/13219/13219697.png" 
                alt="Internship Paid" 
                className="w-24 h-24 mx-auto mb-4 rounded-lg"
              />
              <h6 className="font-semibold text-gray-900">Internship - Paid</h6>
            </div>
            <div className="text-center">
              <img 
                src="https://media.istockphoto.com/id/1479005384/vector/earth-globe-in-academic-mortarboard-graduation-cap-vector-illustration-isolated-on-white.jpg?s=612x612&w=0&k=20&c=CbMGykrHUVyk3_RprI1D6Yjk-wqLbfBnYc-JuwNH07Y=" 
                alt="Study Abroad" 
                className="w-24 h-24 mx-auto mb-4 rounded-lg"
              />
              <h6 className="font-semibold text-gray-900">Study Abroad</h6>
            </div>
            <div className="text-center">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/3482/3482504.png" 
                alt="Training Program" 
                className="w-24 h-24 mx-auto mb-4 rounded-lg"
              />
              <h6 className="font-semibold text-gray-900">Training Program</h6>
            </div>
            <div className="text-center">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/17773/17773013.png" 
                alt="Research Projects" 
                className="w-24 h-24 mx-auto mb-4 rounded-lg"
              />
              <h6 className="font-semibold text-gray-900">Research Projects</h6>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://img.freepik.com/free-photo/personal-shopper-office-with-client_23-2148929566.jpg?semt=ais_hybrid&w=740" 
                alt="Personal Shopper Office" 
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div>
              <p className="text-blue-600 font-semibold mb-2">Our Vision</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Your trusted global education partner</h2>
              <p className="text-gray-600 text-lg">
                We bridge the gap between aspirations and opportunities through ethical, transparent, and student-focused counseling. From internships to migration support, Candid Agents is your trusted partner for studying, working, and settling abroad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex items-start space-x-4">
              <img 
                src="https://5.imimg.com/data5/DJ/TI/GLADMIN-49884082/expert-counseling-service-500x500.png" 
                alt="Expert Counseling" 
                className="w-16 h-16 flex-shrink-0"
              />
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Expert Counseling Support</h4>
                <p className="text-gray-600">Get one-on-one support from certified education counselors to make the best academic decisions.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS511PtbPCDCUvX8xiQOm8mttie_jueqNPlbHeQLfxE2D55lbJzteZtFSYvOYxcVmyb1hI&usqp=CAU" 
                alt="Visa Guidance" 
                className="w-16 h-16 flex-shrink-0"
              />
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Tailored Visa Guidance</h4>
                <p className="text-gray-600">Receive clear, personalized support for student visas, skilled migration, and more — all handled with care and legal expertise.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center space-x-8 overflow-x-auto">
            <img src="https://educational-consultation.vercel.app/images/MMA.png" alt="MMA" className="h-12" />
            <img src="https://educational-consultation.vercel.app/images/MARA.png" alt="MARA" className="h-12" />
            <img src="https://educational-consultation.vercel.app/images/MIA.png" alt="MIA" className="h-12" />
            <img src="https://educational-consultation.vercel.app/images/MMA.png" alt="MMA" className="h-12" />
            <img src="https://educational-consultation.vercel.app/images/MARA.png" alt="MARA" className="h-12" />
            <img src="https://educational-consultation.vercel.app/images/MIA.png" alt="MIA" className="h-12" />
          </div>
        </div>
      </section>

      {/* Working Hours & Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Working Hours</h4>
              <p className="text-gray-600 mb-4">Urgent call for patient <a href="tel:+0808-274-3429" className="text-blue-600 hover:underline">0808 274 3429</a></p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-semibold">Monday - Friday</span>
                  <span>08:00 am - 12:00 pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Saturday</span>
                  <span>10:00 am - 12:00 pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Sunday</span>
                  <span>By Appointment</span>
                </div>
              </div>
            </div>
            <div>
              <p className="text-blue-600 font-semibold mb-2">why choose us</p>
              <h5 className="text-xl font-bold text-gray-900 mb-6">We deliver transparent, ethical, and student-first education consulting — just like our name suggests.</h5>
              <ul className="space-y-4">
                <li>
                  <strong>Genuine Guidance</strong> No sales pitches. Just honest, expert advice tailored to your journey.
                </li>
                <li>
                  <strong>Student-Centered Approach</strong> Your goals drive every recommendation we make.
                </li>
                <li>
                  <strong>Integrity-Driven Process</strong> We believe in doing things the right way — with honesty, respect, and professionalism.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <img 
              src="https://educational-consultation.vercel.app/images/icon/education.png" 
              alt="Education Icon" 
              className="h-16 w-16 mx-auto mb-4"
            />
            <p className="text-blue-600 font-semibold mb-2">Our Team</p>
            <h2 className="text-4xl font-bold text-gray-900">Meet Our Expert Counselors</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Ms. Anjali Verma", title: "Senior Education Counselor" },
              { name: "Mr. Rohit Sinha", title: "Visa & Admission Expert" },
              { name: "Ms. Nidhi Mehta", title: "Career Guidance Specialist" },
              { name: "Mr. Aman Kapoor", title: "International University Coordinator" },
              { name: "Ms. Sneha Malhotra", title: "Student Counseling Psychologist" },
              { name: "Prof. Arvind Rao", title: "Academic Strategy Advisor" }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <img 
                  src="https://img.freepik.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-875.jpg?semt=ais_hybrid&w=740" 
                  alt={member.name} 
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
                <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
                <p className="text-blue-600 font-semibold mb-4">{member.title}</p>
                <p className="text-gray-600 mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo magni aut unde cupiditate reprehenderit fugiat. Sed?</p>
                <div className="text-sm text-gray-600">
                  <p>Phone: <a href="tel:+44-0-131-226-2200" className="text-blue-600 hover:underline">+44 (0) 131 226 2200</a></p>
                  <p>Email: <a href="mailto:info@headmedical.com" className="text-blue-600 hover:underline">info@headmedical.com</a></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <img 
                src="https://educational-consultation.vercel.app/images/icon/sucessful.png" 
                alt="Successful Admissions" 
                className="h-16 w-16 mx-auto mb-4"
              />
              <div className="text-4xl font-bold mb-2">5K</div>
              <h4 className="text-xl font-semibold">Successful Admissions</h4>
            </div>
            <div>
              <img 
                src="https://educational-consultation.vercel.app/images/icon/partner.png" 
                alt="Partner Universities" 
                className="h-16 w-16 mx-auto mb-4"
              />
              <div className="text-4xl font-bold mb-2">100+</div>
              <h4 className="text-xl font-semibold">Partner Universities</h4>
            </div>
            <div>
              <img 
                src="https://educational-consultation.vercel.app/images/icon/visa.png" 
                alt="Client Satisfaction" 
                className="h-16 w-16 mx-auto mb-4"
              />
              <div className="text-4xl font-bold mb-2">99%</div>
              <h4 className="text-xl font-semibold">Client Satisfaction</h4>
            </div>
            <div>
              <img 
                src="https://educational-consultation.vercel.app/images/icon/experience.png" 
                alt="Years Experience" 
                className="h-16 w-16 mx-auto mb-4"
              />
              <div className="text-4xl font-bold mb-2">10+</div>
              <h4 className="text-xl font-semibold">Years Experience</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h6 className="text-blue-600 font-semibold mb-2">Our Testimonial</h6>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Client Reviews</h2>
            <a href="#" className="text-blue-600 hover:underline">See All Reviews</a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Ritika Sharma",
                title: "B.Tech Student, Canada",
                image: "https://educational-consultation.vercel.app/images/resource/author-3.jpg",
                review: "The team helped me with course selection, university shortlisting, and visa process. Their continuous guidance made everything smooth and stress-free for me and my family."
              },
              {
                name: "Amit Verma",
                title: "B.Tech Student, Australia",
                image: "https://educational-consultation.vercel.app/images/resource/author-2.jpg",
                review: "I was confused about which country to choose for studies. Their counselors offered the best options, handled all documents, and prepared me well for my journey abroad."
              },
              {
                name: "Neha Kapoor",
                title: "MBA Student, UK",
                image: "https://educational-consultation.vercel.app/images/resource/author-3.jpg",
                review: "With their help, I got into a top UK university. From SOP writing to mock interviews and final preparations, the experience was extremely professional and supportive throughout."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-blue-600">{testimonial.title}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{testimonial.review}</p>
                <div className="border-t pt-4">
                  <img 
                    src="https://finbiz.pixcelsthemes.com/finbiz-html/assets/images/testimonials/icon/logo-01.png" 
                    alt="Logo" 
                    className="h-8"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <img 
                src="https://educational-consultation.vercel.app/images/faq.png" 
                alt="FAQ" 
                className="w-full rounded-lg"
              />
            </div>
            <div>
              <p className="text-blue-600 font-semibold mb-2">Frequently asked questions</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Have Questions? We've Got Answers</h2>
              
              <div className="space-y-4">
                {[
                  {
                    question: "Which countries do you help with?",
                    answer: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam alias quaerat expedita. Adipisci, nesciunt vel! Consequuntur necessitatibus..."
                  },
                  {
                    question: "Can I get a scholarship?",
                    answer: "Duis sed odio sit amet nibh vulputate cursus accumsan ipsuy veli Nam nec tellus a odio ti tora torquperauris ine..."
                  },
                  {
                    question: "What if I have a low score?",
                    answer: "Duis sed odio sit amet nibh vulputate cursus accumsan ipsuy veli Nam nec tellus a odio ti tora torquperauris ine..."
                  },
                  {
                    question: "What hospital I'm treated at?",
                    answer: "Duis sed odio sit amet nibh vulputate cursus accumsan ipsuy veli Nam nec tellus a odio ti tora torquperauris ine..."
                  }
                ].map((faq, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg">
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 focus:outline-none"
                    >
                      {faq.question}
                    </button>
                    {activeAccordion === index && (
                      <div className="px-6 pb-4">
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img 
                src="https://educational-consultation.vercel.app/images/icon/education.png" 
                alt="Education Icon" 
                className="h-10 w-10 mr-3"
              />
              <h3 className="text-2xl font-bold">Educational Consulting</h3>
            </div>
            <p className="text-gray-400 mb-8">Your trusted partner for global education opportunities</p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white">Contact Us</a>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800">
              <p className="text-gray-400">&copy; 2024 Educational Consulting. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}