import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./component/Nevbar";
import Footer from "./component/Footer";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import EnquiryPopup from "./component/customcomponent/EnquiryPopup";

const Layout = () => {
  // IndiaDeals number with country code, no spaces or "+" (tel: adds the "+"; wa.me wants digits only)
  const phoneNumber = "919818763100";
  const whatsappNumber = "919818763100";

  const location = useLocation();

    const page = location.pathname.split("/")[1]; // Get the first segment of the path
    const project = location.pathname.split("/")[2]; // Get the second segment of the path
    const propertyProject = location.pathname.split("/")[2]; // Get the second segment of the path
  console.log(page,'page is the',project);

  // 2. Define the paths where you want to hide the header/footer
  const hiddenPaths = ["/irish-platinum", "/eldeco-eoe","/ace-estate","/crc-maesta","/ashtech-presidential-towers", "/ace-acreville", "/ace-hanei","/sobha-rivana"];
  const isAdPage = ["eledeco-quintessence", "prestige-bougainvillea-gardens", "irish-eta-1-greater-noida"].includes(page); // PPC pages with their own header, footer and contact bar
  const hideLayout = isAdPage || hiddenPaths.includes(location.pathname);

  // The dashboard has its own Help & Support / Contact Support entry points,
  // so the site-wide floating Call/WhatsApp widget just overlaps its content.
  const hideFloatingContact = isAdPage || location.pathname === "/mydashboard";

  const capitalizeWords = (str) =>
  str
    ?.replace(/[-_]/g, " ") // replace - or _ with space
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const formattedProject = capitalizeWords(project);
const formattedPage = capitalizeWords(page);
let message = ''
  // condition
  if (page === "property" && project) {
    message = `Hi I am interested in your property ${formattedProject}`;
  }
  if (
  page !== "" &&
  project &&
  !project.toLowerCase().includes("ffid")
) {
   message =
  page === "property"
    ? `Hi I am interested in your property ${formattedProject}`
    : `Hi I am interested in **${formattedPage}**`;
  }else {
       message =
  page === "property"
    ? `Hi I am interested in your property ${formattedProject}`
    : `Hi I am interested in **${formattedPage}**`;
  }
// encode for URL
const encodedMessage = encodeURIComponent(message);

  // document.addEventListener("contextmenu", (e) => e.preventDefault());

  return (
    <>
     {!hideLayout && <Navbar />}
      <Outlet />
      {!hideLayout && <Footer />}

      {/* site-wide enquiry form (opens by itself on property / listing / project pages) */}
      {!hideLayout && <EnquiryPopup />}

      {/* Floating Buttons */}
      {!hideFloatingContact && (
        <div className="fixed bottom-5 right-4 flex flex-col gap-3 z-50">

          {/* Call Button */}
          <a
            href={`tel:+${phoneNumber}`}
            className="group flex items-center gap-2 bg-[#011638] text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 transition-all"
          >
            <FaPhoneAlt size={18} className="text-white" />
            <span className="hidden md:inline text-sm font-medium text-white">
              Call Now
            </span>
          </a>

          {/* WhatsApp Button */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodedMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 transition-all"
          >
            <FaWhatsapp size={20} />
            <span className="hidden md:inline text-sm font-medium">
              WhatsApp
            </span>
          </a>

        </div>
      )}
    </>
  );
};

export default Layout;