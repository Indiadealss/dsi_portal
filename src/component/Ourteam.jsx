import teambanner from '../Images/teamsBanner.jpg';
import soniMam from '../Images/Soni-mam.webp';
import saurabh from '../Images/saurabhYadav.jpg';
import Deepusir from '../Images/deepujaiswal.jpeg';
import RichaMam from '../Images/richmam.webp';
import { HR_PHONE, HR_PHONE_DISPLAY } from '../utils/contact';



const Ourteam = () => {
  return (
    <div>
      {/* HERO SECTION */}


      {/* our team our streanth */}
      <div className=''>


        <div className='p-0 md:p-10 bg-opacity-0'>
          <div className='mx-auto'>
            <h1 className='text-center mt-10 font-bold text-[#313036] text-xl text-4xl uppercase'>Our Management</h1>
            <div className='mx-auto w-10 border mt-3'></div>
          </div>
          <div className='shadow-xl md:mx-10 mt-10 py-3    bg-white flex flex-col md:flex-row'>
            <div>
              <div className='   overflow-hidden ms-4'>
                <img src={soniMam} alt='...' className='w-80 h-[400px] object-cover object-top rounded-t-full' />
              </div>

              <h1 className='text-center text-[#313036] uppercase font-black text-xl'>Mrs. Soni Yadav</h1>
            </div>

            <div className='mt-10 ms-4'>
              <h1 className='font-bold text-[#313036] text-xl uppercase'>Chief executive officer (CEO)</h1><br />
              <div className='w-[85vw] md:w-[60vw] ms-4 pe-10'>
                <p className='text-justify text-gray-600'>
                  <span className='text-justify text-gray-600 leading-6'>
                    Soni Yadav is a highly experienced real estate professional with 14 years of extensive experience in the real estate industry. She has built a strong reputation for delivering reliable property consultation and helping clients make confident investment decisions.
                    She holds a Bachelor’s Degree in Computer Science (BCA), which gives her strong analytical and technological skills that support modern real estate marketing and client management.
                    Soni has also completed professional training certifications in the real estate sector, enhancing her knowledge of property laws, sales strategies, and client advisory.
                    She is a RERA Registered Real Estate Professional, ensuring transparency, legal compliance, and trustworthy services for every client.
                    With deep market knowledge, strong negotiation skills, and a client-focused approach,
                    She helps buyers and investors find the right property with maximum value and long-term growth potential.
                  </span>
                </p>
              </div>
            </div>
          </div>

          

          <div className='shadow-xl md:mx-10 mt-10 py-3 my-10    bg-white flex flex-col md:flex-row'>
            <div>
              <div className='   overflow-hidden ms-4'>
                <img src={Deepusir} alt='...' className='w-80 h-[400px] object-cover object-top rounded-t-full' />
              </div>

              <h1 className='text-center text-[#313036] uppercase font-black text-xl'>Mr. Deepu Jaswal</h1>
            </div>

            <div className='mt-10 ms-4'>
              <h1 className='font-bold text-xl text-[#313036] uppercase'>Managing Director (MD)</h1><br />
              <div className='w-[85vw] lg:w-[60vw] ms-4 pe-10'>
                <p className='text-justify text-gray-600'>
                  <span className='text-justify text-gray-600 leading-6'>
                    Deepu Jaiswal is a dedicated real estate professional with over 15 years of experience in the real estate industry. He has successfully guided numerous clients in making profitable property investments and building long-term real estate portfolios.
                    He holds a Master’s Degree in Commerce (M.Com), which provides him with strong knowledge in finance, business management, and investment planning—skills that are essential for strategic property advisory.
                    Deepu has also completed professional training certifications in real estate, strengthening his expertise in property marketing, legal compliance, and customer relationship management.
                    He is a RERA Registered Real Estate Professional, ensuring transparency, ethical practices, and secure property transactions for clients.
                    With deep market insight, strong leadership, and a vision for growth, Deepu Jaiswal is committed to helping clients find high-value real estate opportunities and secure long-term investment returns.
                  </span>
                </p>
              </div>
            </div>
          </div>


          {/* <div className='shadow-xl md:mx-10 mt-10 py-3    bg-white flex flex-col md:flex-row'>
            <div>
              <div className='   overflow-hidden ms-4'>
                <img src={saurabh} alt='...' className='w-80 h-[400px] object-cover object-top rounded-t-full' />
              </div>

              <h1 className='text-center text-[#313036] uppercase font-black text-xl'>Mr. Saurav yadav</h1>
            </div>

            <div className='mt-10 ms-4'>
              <h1 className='font-bold text-[#313036] text-xl uppercase'>President - Sales & Marketing</h1><br />
              <div className='w-[85vw] md:w-[60vw] ms-4 pe-10'>
                <p className='text-justify text-gray-600'>
                  <span className='text-justify text-gray-600 leading-6'>
                    With over 10+ years of dedicated experience in the real estate sector, Saurav  brings a sophisticated, analytical approach to the property market, underpinned by the strategic foundations of an MBA in Marketing from Graphic Era University, Dehradun. Over the past ten years, Saurav has cultivated a reputation for excellence by bridging the gap between complex market dynamics and high-value investment opportunities, ensuring that every client benefits from data-driven insights and meticulous attention to detail. His expertise spans the full spectrum of the industry, specializing in all types of residential and commercial properties—from luxury home acquisitions to high-stakes corporate developments—driven by a commitment to transparency, professional integrity, and long-term asset growth. By leveraging his advanced academic background in marketing and a deep-rooted understanding of regional real estate trends, Saurav provides a seamless, end-to-end consultancy experience that transforms property transactions into strategic legacy-building milestones.
                  </span>
                </p>
              </div>
            </div>
          </div> */}

          
          {/* <div className='shadow-xl md:mx-10 mt-10 py-3 my-10    bg-white flex flex-col md:flex-row'>
            <div>
              <div className='    overflow-hidden ms-4'>
                <img src={RichaMam} alt='...' className='w-80 h-[400px] object-cover object-top rounded-t-full' />
              </div>

              <h1 className='text-center text-[#313036] uppercase font-black text-xl'>Mrs. </h1>
            </div>

            <div className='mt-10 ms-10'>
              <h1 className='font-bold text-[#313036] text-xl uppercase'>HR Manager</h1>
              <a href={`tel:${HR_PHONE}`} className='mt-1 inline-block text-sm font-semibold text-gray-600 hover:text-[#313036] hover:underline'>
                {HR_PHONE_DISPLAY}
              </a><br />
              <div className='w-[85vw] lg:w-[60vw] ms-2 pe-10'>
                <p className='text-justify text-gray-600'>
                  <span className='text-justify text-gray-600 leading-6'>
                    Richa Kesari is a Human Resource & Office Administration Professional
                    and dedicated professional with 5 years of experience in Human Resource and Office Administration. She plays an important role in managing daily office operations, employee coordination, and administrative efficiency within the organization.
                    She holds a Bachelor of Commerce (B.Com) degree and also has a professional qualification in Company Secretary, which adds strong knowledge of corporate compliance, office processes, documentation, and organizational management.
                    With her structured working style, professional approach, and strong administrative capabilities, Richa contributes significantly to maintaining smooth internal operations and effective human resource management.
                    Her expertise in office coordination, employee support, documentation, and compliance makes her a valuable part of the organization’s growth and professionalism.
                  </span>
                </p>
              </div>
            </div>
          </div> */}


        </div>


      </div>
    </div>
  )
}

export default Ourteam
