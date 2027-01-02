import { lazy, Suspense } from "react";
import { Navigate, useRoutes } from "react-router-dom";
import { useLocation } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Postproperty } from './component/Postproperty'
import { Postpropertyform } from './component/Postpropertyform'
import { Property } from './component/Property'
import Home from "./component/Home";
import Propertydetails from "./component/Propertydetails";
import Userlogin from "./component/Userlogin";
import Scrooltop from "./component/customcomponent/Scrooltop";
import Emicomponent from "./component/customantdesign/Emicomponent";
import { useDispatch, useSelector } from "react-redux";
import { clearUser, setUser } from "./component/Redux/userSlice";
import { useEffect } from "react";
import { getUserDetatils } from "./api/api";
import { updateField } from "./component/Redux/propertySlice";
import Buyservice from "./component/Buyservice";
import Addsomething from "./component/customantdesign/Addsomething";
import Privacy from "./component/privacy/Privacy";
import Termsconditions from "./component/privacy/Termsconditions";
import Contactus from "./component/customantdesign/Contactus";
import Cancellation from "./component/privacy/Cancellation";
import Propertypageslug from "./Propertypageslug";
import Recentactivity from "./component/Recentactivity";
import Adddelercard from "./component/customcomponent/Adddelercard";
import UpcomingProjects from "./component/customcomponent/Upcomingprojects";
import MyIndiadeals from "./component/myindiadeals/MyIndiadeals.jsx";
import Leadsearch from "./component/lead/Leadsearch";
import Allprojects from "./component/Projectslead/Allprojects";
import Allproducts  from "./component/myindiadeals/Allproducts";
import Homepage from "./component/myindiadeals/Homepage";
import Banner from "./component/myindiadeals/Banner";
import Fsllistings from "./component/myindiadeals/Fsllistings";
import Manageboss from "./component/myindiadeals/Manageboss";
import Modify from "./component/myindiadeals/Modify";
import Alllistings from "./component/Projectslead/Alllistings";
import Plainlisting from "./component/Projectslead/Plainlisting";
import Platinumlisting from "./component/Projectslead/Platinumlisting";
import Premimum from "./component/Projectslead/Premimum";
import Inifinitylisting from "./component/Projectslead/Inifinitylisting";
import Ailistings from "./component/Projectslead/Ailistings";
import Supercampain from "./component/Projectslead/Supercampain";
import AllNp from "./component/Projectslead/AllNp";
import Sab from "./component/Projectslead/Sab";
import Emailers from "./component/Projectslead/Emailers";
import Omniads from "./component/Projectslead/Omniads";
import Allresponse from "./component/Manageresponse/Allresponse";
import Editprojectdetails from "./component/myindiadeals/Editprojectdetails";
import Thankyou from "./component/customcomponent/Thankyou";
import DynamicresponseallListing from "./component/crmCustomcomponents/DynamicresponseallListing";
import ShortList from "./component/MyProfile/ShortList";
import Editprofileproject from "./component/myindiadeals/Editprofileproject";
import EditPropertyStepper from "./component/myindiadeals/EditPropertyProject";
import NotFound from "./component/NotFound";
import Layout from "./Layout";
import Irishplatinum from './component/adcomponents/Irishplatinum.jsx'
import EldecoEOE from "./component/adcomponents/EldecoEOE.jsx";
const EldecoQuintessence = lazy(() => import("./component/adcomponents/EldecoQuintessence.jsx"));
const Prestige150 = lazy(() => import("./component/adcomponents/Prestige150.jsx"));
const IrishEta1 = lazy(() => import("./component/adcomponents/IrishEta1.jsx"));
import Aceestaee from "./component/adcomponents/Aceestaee.jsx";
import Crcmaesta from "./component/adcomponents/Crcmaesta.jsx";
import Ashtechpresidentialtowers from "./component/adcomponents/Ashtechpresidentialtowers.jsx";
import Aceacreville from "./component/adcomponents/Aceacreville.jsx";
import Acehanei from "./component/adcomponents/Acehanei.jsx";
import Sobharivana from "./component/adcomponents/Sobharivana.jsx";
import Loginpage from "./component/Loginpage.jsx";
import AllProjects from "./component/AllProjects.jsx";
import PropertyListingPage from "./component/PropertyListingPage.jsx"
import PropertyDetailPage from "./component/Projectpagenew.jsx";
import PropertyDetailsPage from "./component/PropertyDetailsPage.jsx";
import IndiadealsPostProject from "./component/IndiadealsPostProject.jsx";
import ProjectListingStep1 from "./component/Projecttype.jsx";
import Carrer from "./component/Carrer.jsx";
import Hanumatviharawasiya from "./component/Hanumatviharawasiya.jsx";
import Ourteam from "./component/Ourteam.jsx";
import Itteam from "./component/Itteam.jsx";
import Salesteam from "./component/Salesteam.jsx";
import About from "./component/About.jsx";
import Mydashboard from "./component/Mydashboard.jsx";
import Yamunagreencity from "./component/Yamunagreencity.jsx";
import Noidavsnoidaextention from "./component/Noidavsnoidaextention.jsx";
import Noidavsgraternoida from "./component/Noidavsgraternoida.jsx";
import BlogsPage from "./component/BlogsPage.jsx"
import Buyingpropertyindelhi from "./component/Buyingpropertyindelhi.jsx";
import Experionsaatori from "./component/Experionsaatori.jsx";
import Ncrplots from "./component/Ncrplots.jsx";
import Neighbourhood from "./component/Neighbourhood.jsx";
import Affordablesuburb from "./component/Affordablesuburb.jsx";
import Godrejproperties from "./component/Godrejproperties.jsx";
import Godrejaquired from "./component/Godrejaquired.jsx";
import Neighborhood from "./component/Neighborhood.jsx";
import Homebuyers from "./component/Homebuyers.jsx";
import Exclusivenew from "./component/Exclusivenew.jsx";
import Createcampaignform from "./component/CreateCampaignForm.jsx";
import Unfurnishedsemifurnished from "./component/Unfurnishedsemifurnished.jsx";
import PreviewCampain from "./component/PreviewCampain.jsx";
import Blogs from "./Blogs.jsx";
import BusinessProfile from "./component/BusinessProfile.jsx";

function App() {

  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  // console.log(user);
  const location = useLocation();

  
   useEffect(() => {
  getUserDetatils()
    .then(res => {
      if (res.status === 200) {

        const usedetails = res.data.usedetails;

        console.log(usedetails,'hello');
        console.log("Payload:", usedetails);

        dispatch(setUser({
          id: usedetails._id,
          name: usedetails.name,
          email: usedetails.email,
          mobile: usedetails.mobile,
          company_name: usedetails.company_name,
          company_url: usedetails.company_url,
          company_profile: usedetails.company_profile,
          address: usedetails.address,
          landline: usedetails.landline,
          you_are: usedetails.you_are,
          logo: usedetails.logo,
          profile_photo: usedetails.profile,
          role: usedetails.role,
        }));

        dispatch(updateField({ owner: usedetails._id }));

      }
    })
    .catch(err => {
      console.error(err);
    });
}, [dispatch]);

useEffect(() => {
  console.log("Redux User State:", user);
}, [user]);
//hel
  
  let routes = useRoutes([
    {
      element:<Layout />,
      children:[
    { path: "/", element: <Home /> },
    {path:'/irish-platinum',element:<Irishplatinum />},
    {path:'/eldeco-eoe',element:<EldecoEOE />},
    // PPC page. The ad URL is spelled "eledeco"; the bare path works too
    {path:'/eledeco-quintessence/address?',element:<Suspense fallback={null}><EldecoQuintessence /></Suspense>},
    {path:'/prestige-bougainvillea-gardens',element:<Suspense fallback={null}><Prestige150 /></Suspense>},
    // its old address (also redirected in vercel.json); keeps the ad tracking in the link
    {path:'/prestige-sector-150-noida',element:<Navigate to={`/prestige-bougainvillea-gardens${window.location.search}`} replace />},
    {path:'/ace-estate',element:<Aceestaee />},
    {path:'/crc-maesta',element:<Crcmaesta />},
    {path:'/ashtech-presidential-towers',element:<Ashtechpresidentialtowers />},
    {path:'/ace-acreville',element:<Aceacreville />},
    {path:'/sobha-rivana',element:<Sobharivana />},
    // {path:'/',},
    {path:'/careers',element:<Carrer />},
    {path:'/hanumat-vihar-awasiya-yojna', element:<Hanumatviharawasiya />},
    {path:'/management-team', element:<Ourteam />},
    {path:'/about-us', element:<About />},
    {path:'/mydashboard',element:<Mydashboard />},
    {path:'/mydashboard/:tab',element:<Mydashboard />},
    {path:'/it-team', element:<Itteam />},
    {path:'/sales-team', element:<Salesteam />},
    {path:'/ace-hanei',element:<Acehanei />},
    {path:'/irish-eta-1-greater-noida',element:<Suspense fallback={null}><IrishEta1 /></Suspense>},
    {path:'/recent-activity', element: <Recentactivity />},
    {path:"/emicomponent",element: <Emicomponent />},
    {path:"/user",element:<Userlogin />},
    {path:"/login",
      element:user.loggedIn ?  <Navigate to="/" /> : <Loginpage />
    },
    { path: "/property",element:<Property />},
    { path:"/our-blogs", element:<BlogsPage />},
    { path: "/project",element:<AllProjects />},
    {path:"/property-detail-page",element:<IndiadealsPostProject />},
    {path:"/choose-listing-type", element:<ProjectListingStep1 /> },
    {path: "/Propertylistingpage", element:<PropertyListingPage />},
    {path: "/:slug",element:<Propertypageslug />},
    {path:"/post-property",
       element:user.loggedIn ?  <Postpropertyform /> : <Postproperty />
    },
    { path:"/edit-property/:id", element:<EditPropertyStepper /> },
    { path: "/create-campaign", element: <Createcampaignform /> },
    { path: "/preview-campaign", element: <PreviewCampain />},
    { path: "/bussinessProfile",element:<BusinessProfile />},
    
    {
      path:"/blog",
      children:[
        { path:'noida-vs-noida-extension-comparison',element:<Noidavsnoidaextention />},
        { path: 'yamuna-expressway-buy-the-dream-today-enjoy-gains-tomorrow', element:<Yamunagreencity />},
        { path: 'noida-vs-greater-noida', element:<Noidavsgraternoida />},
        {
          path: 'guide-to-buying-a-property-in-ncr',
          element:<Buyingpropertyindelhi />
        },
        {
          path:'project-watch-noida-sector-151-experion-saatori',
          element:<Experionsaatori />
        },
        {path:'the-ultimate-ncr-plot-buying-guide', element:<Ncrplots />},
        {path:'neighbourhood-watch-sector-150-noida-is-a-residential-oasis', element: <Neighbourhood /> },
        {path:'greater-noida-west-affordable-suburb-turns-into-luxury-pin-code', element: <Affordablesuburb /> },
        {path:'news-godrej-properties-acquires-land-parcel-in-noida-sector-151', element: <Godrejproperties /> },
        {path:'godrej-acquires-massive-land-parcel-in-greater-noida', element: <Godrejaquired />},
        {path:'neighborhood-watch-sector-97-noida-for-low-density-luxury', element: <Neighborhood />},
        {path:'why-luxury-homebuyers-are-choosing-yamuna-expressway', element: <Homebuyers />},
        {path: 'exclusive-new-project-launched-in-greater-noida-by-irish-group', element: <Exclusivenew />},
        {path: 'unfurnished-semi-furnished-fully-furnished', element: <Unfurnishedsemifurnished /> },
        {path:':slug',element: <Blogs />}
      ]
    },
    {
  path: "/myindiadeals",
  element: <MyIndiadeals />,
  children:[
    { index: true, element: <Homepage /> },
    { path:"all_listings/ALL", element:<Allprojects /> },
    { path:"all_listings", element:<Allproducts /> },
    { path:"homepage", element:<Homepage />},
    { path:"all_listings/LP", element:<Alllistings />},
    { path:"Edit_Profile/LP", element:<Editprofileproject />},
    { path:"all_listings/responce/:id",element:<DynamicresponseallListing />},
    { path:"all_listings/LP-f", element:<Plainlisting />},
    { path:"all_listings/BANNER", element:<Banner />},
    { path:"fslMybrandsdoor", element:<Fsllistings />},
    { path:"manageBoss", element:<Manageboss />},
    {path:"editProfile",element:<Modify />},
    { path:"all_listings/LP-P", element:<Platinumlisting />},
    { path:"all_listings/LP-R", element:<Premimum />},
    { path:"all_listings/LP-I", element:<Inifinitylisting />},
    { path:"all_listings/LP-T", element:<Ailistings />},
    { path:"all_listings/CMT", element:<Supercampain />},
    { path:"all_listings/SAB", element:<Sab />},
    { path:"all_listings/ALLNP", element:<AllNp />},
    { path:"all_listings/MM", element:<Emailers />},
    { path:"all_listings/OA", element:<Omniads />},
    { path:"all_responses/ALL",element:<Allresponse />},
    { path:"edit-title-discription",element:<Editprojectdetails />}
  ]
},
    {path:'/contact-us',element:<Contactus />},
    {path:"/addSomething-9890",element:<Addsomething />},
    {path:"/addUpcomingProject",element:<UpcomingProjects />},
    {path:"/addDeler-021190",element:<Adddelercard />},
    {path:"/do/buyservie", element:<Buyservice />},
    {path:"/info/privacy",element:<Privacy />},
    {path:"/info/terms-and-conditions",element:<Termsconditions />},
    {path:"/info/cancellation-policy",element: <Cancellation />},
    {path:"/postproperty", element:<Postpropertyform />},
]  
  },

    // ✅ Redirect all unknown routes
    {path:"/sucessfullydownload",element:<Thankyou />},
    { path: "*", element: <NotFound /> },
  ]);

  


  return (
    <>
    <Scrooltop>  {/* 👈 always visible */}
      {routes}
      </Scrooltop>
    </>
  );
}

export default App;
