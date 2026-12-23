import React, { useState, useEffect, useMemo } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/solid'
import FloorSelector from './customcomponent/Floorseclector';
import { useSelector } from 'react-redux';
import { DatePicker, Space } from 'antd';
import { useDispatch } from 'react-redux';
import { Postpropertyform } from './Postpropertyform';
import { PlusOutlined, CheckOutlined } from '@ant-design/icons';
import { updateField } from './Redux/propertySlice';
import { MdAddCircleOutline } from 'react-icons/md';
import { GrSubtractCircle } from 'react-icons/gr';
import computerTable from '../Images/computerTable.avif';
import { MdEdit } from "react-icons/md";
import shop from '../Images/shop.jpeg'
import { parseProjectDoc } from '../utils/parseProjectDoc';
import { hasStatus, toggleStatus } from '../utils/status';
const onChange = (date, dateString) => {
  // console.log(date, dateString);
};

export const Profileproperty = ({ setValidator }) => {


  const propertyData = useSelector((state) => state.property.data);
  const isForedit = useSelector((state) => state.property.isEditMode);

  const [coverdParking, setCoverdParking] = useState(propertyData.coveredparking || 0);
  const [uncoverdParking, setUncoverdParking] = useState(propertyData.uncoveredparking || 0);
  const [addsuperBuild, setAddSuperBuild] = useState(false);
  const [noBedroom, setNoBedroom] = useState(propertyData.bedroom || '');
  const [noBalconies, setNoBalconies] = useState(propertyData.balconies || '');
  const [noBathroom, setNoBathroom] = useState(propertyData.bathroom || '');
  const [ageProperty, setAgeProperty] = useState(propertyData.propertyage || '');
  const [ownership, setOwnership] = useState(propertyData.ownership || '');
  const [availablef, setAvailablef] = useState(propertyData.availabestatus || '');
  const [description, setDescription] = useState(propertyData.description || '');
  const [paPlotArea, setPlotArea] = useState(propertyData.plotarea || null);
  const [buArea, setBuArea] = useState(propertyData.buildarea || null);
  const [ploatbuArea, setPloatBuArea] = useState(propertyData.buildarea || null);
  const [caArea, setCaArea] = useState(propertyData.carpetarea || null);
  const [possession, setPossession] = useState(propertyData.Possession || '');
  const [numCabin, setNumCabin] = useState(propertyData.numCabin || null);
  const [numSets, setNumSeats] = useState(propertyData.numSets || null);
  const [maxnumSets, setMaxnumSets] = useState(null);
  const [mettingRoom, setMettingRoom] = useState(null);
  const [numFlats, setNumFlats] = useState(propertyData.numFlats || null);
  const [offices, setOffices] = useState([]);
  const [selectedKey, setSelectedKey] = useState("");
  const [value, setValue] = useState("");
  const [manualPossession, setManualPossession] = useState(false);
  const [manualMonth, setManualMonth] = useState("");
  const [manualYear, setManualYear] = useState("");
  const [considerfaq, setConsiderFaq] = useState("");
  const [area, setArea] = useState('');
  const [length, setLength] = useState('');
  const [Breadth, setBreadth] = useState('');
  const [availabestatus, setChoiseProperty] = useState(propertyData.availabestatus || '');
  const [hotScreen, setHotScreen] = useState(propertyData.hotScreen || false);
  const [choiseWashroom, setChoiseWashroom] = useState('');
  const [choiseConfrance, setChoiseConfrance] = useState('');
  const [recptionarea, setRecptionArea] = useState('');
  const [parking, setParking] = useState('');
  const [pantry, setPantry] = useState('')
  const [privateWashroom, setPrivateWashroom] = useState(0);
  const [publicWashroom, setPublicWashroom] = useState(0);
  const [saftyFeature, setSaftyFeature] = useState([])

  const [faqText, setFaqText] = useState(propertyData.faqText || "");
  // FAQ question from Word (or an earlier custom one); "" = the default "Why you should consider <name>?"
  const [faqQuestion, setFaqQuestion] = useState("");

  const [unitType, setUnitType] = useState("");  // Office / Shop / etc.
  const [entries, setEntries] = useState([]);    // stores size + price pairs
  const [officeunit, setOfficeunit] = useState(propertyData.officeUnits || []);        // final output
  const [units, setUnits] = useState(propertyData.unitData || []);
  const [dropdown, setDropdown] = useState(false)
  const [buildUpdropdown, setBuildUpDropdown] = useState(false)
  const [carpetArea, setCarpetArea] = useState(false)
  const [plotarea, setPloatarea] = useState('sq.ft');
  const [buildarea, setBuildarea] = useState('sq.ft');
  
  const [carpet, setCarpet] = useState('sq.ft');
  const [totalFloor, setTotalFloor] = useState(0);
  const [projectTotalFloor, setProjectTotalFloor] = useState(propertyData.projectTotalFloor || null);
  const [reraStatus, setReraStatus] = useState(propertyData.reraStatus || "Not Available");
  const [reraNumber, setReraNumber] = useState(propertyData.rera || "");
  const [superBuildUParia, setSuperBuildUParia] = useState(propertyData.superBuildUParia || 0);

  const [plotFloorDetails,setPlotFloorDetails] = useState(propertyData.plotFloorDetails || 0);
  const [boundary, setBoundary] = useState("");
  const [openSides, setOpenSides] = useState("");
  const [approvedBy, setApprovedBy] = useState("");


  const propertyDataFirst = useSelector((state) => state.property.data);

  //   useEffect(() => {
  //   if (propertyData?.faq?.length > 0) {
  //     setFaqText(propertyData.faq[0].answer.join("\n"));
  //   }
  // }, [propertyData]);

  // useEffect(() => {
  //   if (propertyData?.faq?.length > 0 && isForedit) {
  //     const answer = propertyData.faq[0].answer;

  //     if (Array.isArray(answer)) {
  //       setFaqText(answer.join("\n"));
  //     } else {
  //       setFaqText(answer || "");
  //     }
  //   }
  // }, [isForedit]);

  useEffect(() => {
    if (!faqText && propertyData?.faq?.length > 0) {
      const answer = propertyData.faq[0].answer;

      setFaqText(
        Array.isArray(answer) ? answer.join("\n") : answer || ""
      );
    }
    // keep a custom question (e.g. imported from Word); the default one is rebuilt from the name
    const savedQuestion = propertyData?.faq?.[0]?.question || "";
    if (!faqQuestion && savedQuestion && savedQuestion.trim().toLowerCase() !== defaultFaqQuestion(propertyData.projectname).toLowerCase()) {
      setFaqQuestion(savedQuestion);
    }
  }, [propertyData]);


  useEffect(() => {
    console.log("Redux Updated Data:", propertyData.availabestatus);
  }, [propertyData]);

  // ── Import description + FAQ from a Word file (projects only) ──
  const [docImporting, setDocImporting] = useState(false);
  const [docImportMsg, setDocImportMsg] = useState(null);

  const handleDocImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setDocImporting(true);
    setDocImportMsg(null);
    try {
      const parsed = await parseProjectDoc(file);
      if (!parsed.description && !parsed.faqText) {
        setDocImportMsg({ type: 'error', text: 'No text found in this file.' });
        return;
      }
      if ((description || faqText) && !window.confirm('Replace the current description and FAQ with the content from this file?')) {
        return;
      }
      if (parsed.description) setDescription(parsed.description);
      if (parsed.faqText) setFaqText(parsed.faqText);
      if (parsed.faqQuestion) setFaqQuestion(parsed.faqQuestion);

      const points = parsed.faqText ? parsed.faqText.split('\n').length : 0;
      setDocImportMsg(
        parsed.foundFaqHeading
          ? { type: 'ok', text: `Imported description and ${points} FAQ point${points === 1 ? '' : 's'} from ${file.name}. Check and edit below if needed.` }
          : parsed.foundFaqSection
            ? { type: 'warn', text: `Imported the description (up to the FAQ section). No "Why you should consider …" question found in the FAQs — add the FAQ points manually.` }
            : { type: 'warn', text: `No "Why you should consider …" heading found, so the whole file went into the description. Add the FAQ points manually.` }
      );
    } catch (err) {
      setDocImportMsg({ type: 'error', text: err.message || 'Could not read this file.' });
    } finally {
      setDocImporting(false);
    }
  };

  function defaultFaqQuestion(projectname) {
    return `Why you should consider ${projectname}?`;
  }

  const buildFaqFromTextarea = (projectname, faqText) => {

    const points = faqText
      .split("\n")
      .map(p => p.trim())
      .filter(Boolean);

    return [
      {
        question: faqQuestion.trim() || defaultFaqQuestion(projectname),
        answer: points
      }
    ];
  };





  const formatPriceLabel = (value) => {
    if (!value || isNaN(value)) return "";

    const num = Number(value);
    const CRORE = 10000000;
    const LAKH = 100000;

    if (num >= CRORE) {
      return `${(num / CRORE).toFixed(2)} Cr`;
    }

    if (num >= LAKH) {
      return `${(num / LAKH).toFixed(2)} L`;
    }

    return num.toLocaleString("en-IN");
  };





  useEffect(() => {
    console.log(officeunit);

  }, [officeunit])



  const handleStatusChange = (value) => {
    setReraStatus(value);

    // Automatically clear number if "Not Available"
    if (value === "Not Available") {
      setReraNumber("");
    }
  };

  const handleInput = (value) => {
    setReraNumber(value);
  };

  // saved officeUnits want to delete
  const handleDeleteUnit = (index) => {
    setOfficeunit(prev => prev.filter((_, i) => i !== index));
  };


  // delete the inputs office units
  const handleDeleteEntry = (index) => {
    setEntries(prev => prev.filter((_, i) => i !== index));
  };



  const fields = [
    "price",
    "size",
    "location",
    "floor",
    "furnished",
    "rent",
    "maintenance"
  ];

  const unitConversion = {
  "Sq.ft": 1,
  "Sq.m": 10.7639,
  "Sq.yd": 9,
  "Arce": 43560,
  "Hactare": 107639,
  "Marla": 272.25,
  "Guntha": 1089,
  "Bigha": 27225,
  "Kanal": 5445,
  "Lacha": 43560,
  "Cent": 435.6,
  "Chhatak": 45,
  "Perch": 272.25,
};

  const handleAreaChange = (value) => {
  setArea(value);

  if (length) {
    setBreadth((Number(value) / Number(length)).toFixed(2));
  } else if (breadth) {
    setLength((Number(value) / Number(breadth)).toFixed(2));
  }
};

const handleLengthChange = (value) => {
  setLength(value);

  if (area) {
    setBreadth((Number(area) / Number(value)).toFixed(2));
  } else if (breadth) {
    setArea((Number(value) * Number(breadth)).toFixed(2));
  }
};

const handleBreadthChange = (value) => {
  setBreadth(value);

  if (area) {
    setLength((Number(area) / Number(value)).toFixed(2));
  } else if (length) {
    setArea((Number(length) * Number(value)).toFixed(2));
  }
};

const convertArea = (value, fromUnit, toUnit) => {
  const sqft = value * unitConversion[fromUnit];
  return (sqft / unitConversion[toUnit]).toFixed(2);
};

const linearUnitMap = {
  "Sq.ft": "ft",
  "Sq.m": "m",
  "Sq.yd": "yd",
  "Arce": "ft",
  "Hactare": "m",
  "Marla": "ft",
  "Guntha": "ft",
  "Bigha": "ft",
  "Kanal": "ft",
  "Lacha": "ft",
  "Cent": "ft",
  "Chhatak": "ft",
  "Perch": "ft",
};

const handleBuildPlotarea = (newUnit) => {

  if (area) {
    const converted = convertArea(area, buildarea, newUnit);
    setArea(converted);
  }

  setPloatBuArea(newUnit);
  setBuildUpDropdown(false);
};


  const generateEntries = (count) => {
    if (count <= 0) return;

    setEntries(prev => {
      let arr = [...prev];

      if (count > arr.length) {
        let addCount = count - arr.length;
        for (let i = 0; i < addCount; i++) {
          arr.push({ size: "0", price: "0" });
        }
      } else if (count < arr.length) {
        arr = arr.slice(0, count);
      }

      return arr;
    });
  };



  const dispatch = useDispatch();

  useEffect(() => {
    console.log("POSSESSION SAVED:", possession);
  }, [possession]);



  // useEffect(() => {
  //   const tf = Number(totalFloor)
  //   console.log(considerfaq);

  //   dispatch(updateField({
  //     bedroom: noBedroom, bathroom: noBathroom, balconies: noBalconies, plotarea: paPlotArea, plotSizein: plotarea, buildarea: buArea, buildSizein: buildarea, carpetarea: caArea, carpetSizein: carpet,rera:reraNumber,projectTotalFloor:projectTotalFloor,
  //     totalfloor: totalFloor, availabestatus: availabestatus,numSets:numSets,maxnumSets:maxnumSets,mettingRoom:mettingRoom,numFlats:numFlats, ownership: ownership, propertyage: ageProperty, coveredparking: coverdParking, uncoveredparking: uncoverdParking, description: description, Possession: possession,numCabin:numCabin, saftyFeature: saftyFeature, choiseWashroom: choiseWashroom, choiseConfrance: choiseConfrance, recptionarea: recptionarea, parking: parking, pantry: pantry, privateWashroom: privateWashroom, publicWashroom: publicWashroom,officeUnits:officeunit
  //   }))
  // }, [description,considerfaq])


  useEffect(() => {
    const total = Number(caArea) + Number(buArea);

    setSuperBuildUParia(total);

    console.log(total, 'Number Carpet Area');
  }, [caArea, buArea]);

  const formData = useMemo(() => ({
    bedroom: noBedroom,
    bathroom: noBathroom,
    balconies: noBalconies,
    PlotArea: `${area} ${ploatbuArea}`,
    PlotAreaLength:`${length} ${linearUnitMap[buildarea]}`,
    PlotAreaBreadth:`${Breadth} ${linearUnitMap[buildarea]}`,
    AllowedConstructionDetails:plotFloorDetails,
    wallBoundary:boundary,
    OpenSides:openSides,
    ploatPossession:possession,
    ploatApprovedBy:approvedBy,
    plotarea: paPlotArea,
    plotSizein: plotarea,
    buildarea: buArea,
    buildSizein: buildarea,
    carpetarea: caArea,
    carpetSizein: carpet,
    superBuildUParia: superBuildUParia,
    rera: reraNumber,
    projectTotalFloor,
    totalfloor: totalFloor,
    reraStatus,
    availabestatus,
    hotScreen,
    numSets,
    maxnumSets,
    mettingRoom,
    numFlats,
    ownership,
    propertyage: ageProperty,
    coveredparking: coverdParking,
    uncoveredparking: uncoverdParking,
     faq: buildFaqFromTextarea(
          propertyDataFirst.projectname,
          faqText
        ),
    description,
    Possession: possession,
    numCabin,
    saftyFeature,
    choiseWashroom,
    choiseConfrance,
    recptionarea,
    parking,
    pantry,
    privateWashroom,
    publicWashroom,
    officeUnits: officeunit
  }), [
    noBedroom,
    noBathroom,
    noBalconies,
    paPlotArea,
    area,
    length,
    Breadth,
    plotFloorDetails,
    boundary,
    openSides,
    possession,
    approvedBy,
    plotarea,
    buArea,
    buildarea,
    caArea,
    carpet,
    superBuildUParia,
    reraNumber,
    projectTotalFloor,
    totalFloor,
    reraStatus,
    availabestatus,
    hotScreen,
    numSets,
    maxnumSets,
    mettingRoom,
    numFlats,
    ownership,
    ageProperty,
    coverdParking,
    uncoverdParking,
    faqText,
    faqQuestion,
    description,
    possession,
    numCabin,
    saftyFeature,
    choiseWashroom,
    choiseConfrance,
    recptionarea,
    parking,
    pantry,
    privateWashroom,
    publicWashroom,
    officeunit
  ]);

  useEffect(() => {
    dispatch(updateField(formData));
  }, [formData]);

  //   useEffect(() => {
  //   dispatch(updateField({ offices }));
  // }, [offices]);

  // ✅ Update units only when units change
  useEffect(() => {
    dispatch(updateField({ unitData: units }));
  }, [units]);

  

  // console.log('purpose :', propertyDataFirst.purpose, 'Property:', propertyDataFirst.property, 'property type:', propertyDataFirst.propertyType);

  const noOfBedroom = [
    { name: '1', title: 1 },
    { name: '2', title: 2 },
    { name: '3', title: 3 },
    { name: '4', title: 4 }
  ]

  const balconies = [
    { name: '0', title: 0 },
    { name: '1', title: 1 },
    { name: '2', title: 2 },
    { name: '3', title: 3 },
    { name: '4', title: 'More than 3' }
  ]

  const sizeDropdown = [
    "sq.ft",
    "sq.m",
    "arce",
    "hactare"
  ]

  const ploatSizeDropdown = [
    "Sq.ft",
    "Sq.m",
    "Sq.yd",
    "Arce",
    "Hactare",
    "Marla",
    "Guntha",
    "Bigha",
    "Kanal",
    "Lacha",
    "Cent",
    "Chhatak",
    "Perch",
  ]

  const handleFloorChange = (val) => {
    // val might be "unknown", "G", "B1", "15", "-1" (if you used negative for basement), or free text
    // console.log("floor:", val);
  };


  const handleSelect = (value) => {
    setPloatarea(value);
    setDropdown(false);
  }

  const handleBuild = (value) => {
    setBuildarea(value);
    setBuildUpDropdown(false);
  }

  const handleCarpet = (value) => {
    setCarpet(value);
    setCarpetArea(false);
  }

  function dropDownFun() {
    setDropdown(prev => !prev);
  }

  function buildFun() {
    setBuildUpDropdown(prev => !prev);
  }

  function carpetFun() {
    setCarpetArea(prev => !prev);
  }

  // several can be selected (saved as "Pre Launch, Under construction" — see utils/status.js)
  const availabilityStatus = [
    {
      name: 'Pre Launch',
      label: 'Pre Launch',
    },
    {
      name: 'Ready to move',
      label: 'Ready to move',
    },
    {
      name: 'Under construction',
      label: 'Under construction'
    },
    {
      name: 'New Launch',
      label: 'New Launch'
    }
  ]

  const washroomAvailable = [
    {
      name: 'Available',
      label: 'Available'
    },
    {
      name: 'Not Available',
      label: 'Not Available'
    }
  ]


  // convert to count the price
  const formatToCr = (value, decimals = 2, suffix = "cr onwards") => {
    if (value == null || isNaN(value)) return "";

    const num = Number(value);
    const ONE_CRORE = 1e7;
    const ONE_LAKH = 1e5;

    if (num >= ONE_CRORE) {
      const val = +(num / ONE_CRORE).toFixed(decimals);
      return `${val} ${suffix}`;
    }

    if (num >= ONE_LAKH) {
      const val = +(num / ONE_LAKH).toFixed(decimals);
      return `${val} L onwards`;
    }

    return num.toLocaleString("en-IN");
  };

  const pantryAvalible = [
    {
      name: 'Private',
      label: 'Private'
    },
    {
      name: 'Shared',
      label: 'Shared'
    },
    {
      name: 'Not-Available',
      label: 'Not-Available'
    }
  ]

  const underConcetraction = [
    {
      name: 'within 3 Months',
      label: 'Within 3 Months'
    },
    {
      name: 'within 6 Months',
      label: 'Within 6 Months'
    },
    {
      name: 'By 2026',
      label: 'By 2026'
    },
    {
      name: 'By 2027',
      label: 'By 2027'
    },
    {
      name: 'By 2028',
      label: 'By 2028'
    },
    {
      name: 'By 2029',
      label: 'By 2029'
    }
  ]
  const ageOfProperty = [
    {
      name: '0-1 years',
      label: '0-1 years'
    },
    {
      name: '1-5 years',
      label: '1-5 years',
    },
    {
      name: '5-10 years',
      label: '5-10 years'
    },
    {
      name: '10+ years',
      label: '10+ years'
    }
  ]



  const [facilities, setFacilities] = useState({
    furnishing: "",
    centralAirConditioning: "",
    oxygenDuct: "",
    ups: "",
  });

  const handleFacilityChange = (key, value) => {
    setFacilities({ ...facilities, [key]: value });
  };

  const [parkingsA, setParkingsA] = useState([])
  const parkingAvailable = [
    {
      name: 'Private Parking in Basement',
      label: 'Private Parking in Basement'
    },
    {
      name: 'Private Parking in Outside',
      label: 'Private Parking in Outside'
    },
    {
      name: 'Public Parking',
      label: 'Public Parking'
    }
  ]


  const availblefor = [
    {
      name: 'Boys',
      label: 'Boys'
    },
    {
      name: 'Girls',
      label: 'Girls'
    },
    {
      name: 'Any',
      label: 'Any'
    }
  ]
  const ownershipDetails = [
    {
      name: 'Freehold',
      label: 'Freehold',
    },
    {
      name: 'Leasehold',
      label: 'Leasehold'
    },
    {
      name: 'Co-operative society',
      label: 'Co-operative society'
    },
    {
      name: 'Power of Attorney',
      label: 'Power of Attorney'
    }
  ]

  const faclities = [
    {
      label: 'Furnishing',
      name: 'Furnishing'
    },
    {
      label: 'Central Air Conditioning',
      name: 'Central Air Conditioning'
    },
    {
      label: 'Oxygen Duct',
      name: 'Oxygen Duct'
    },
    {
      label: 'UPS',
      name: 'UPS'
    },
  ]

  const safetyMeasures = [
    {
      name: 'Fire Extinguisher',
      label: 'Fire Extinguisher'
    },
    {
      name: 'Fire Sensor',
      label: 'Fire Sensor'
    },
    {
      name: 'Sprinklers',
      label: 'Sprinklers'
    },
    {
      name: 'Fire House',
      label: 'Fire House'
    }
  ]

  useEffect(() => {
    if (setValidator) {
      setValidator(validateForm);
    }
  }, [noBedroom, noBalconies, noBathroom, ageProperty, ownership, availabestatus, description, numFlats, projectTotalFloor, faqText, faqQuestion]);

  function validateForm() {
    if (propertyDataFirst.purpose != 'Project' && propertyDataFirst.property != 'commercial' && propertyDataFirst.propertyType != 'plotLand' && !noBedroom) {
      alert("Please select Number of Bedroom");
      // console.log(propertyDataFirst.property != 'commercial', propertyDataFirst.property);

      return false;
    }
    if (propertyDataFirst.purpose != 'Project' && propertyDataFirst.property != 'commercial' && propertyDataFirst.propertyType != 'plotLand' && !noBalconies) {
      alert("Please select Number of Balconies");
      return false;
    }
    // if (propertyDataFirst.purpose != 'Project' && propertyDataFirst.Property != 'commercial' && propertyDataFirst.propertyType != 'plotLand'  && !noBathroom) {
    //   alert("Please select Number of Bathroom");
    //   return false;
    // }
    // if (propertyDataFirst.purpose != 'Project' && !numFlats) {
    //   alert('Enter the total number of Flats')
    //   return false;
    // }
    if (propertyDataFirst.purpose === 'Project' && !projectTotalFloor) {
      alert('Enter the total number of Floors')
      return false;
    }
    if (propertyDataFirst.purpose === 'Project' && !ownership) {
      alert('Enter the ownership')
      return false;
    }
    if(!area && propertyDataFirst.propertyType === 'plotLand'){
                alert('Enter the Ploat Area');
                return false;
              }
      
      if(!boundary && propertyDataFirst.propertyType === 'plotLand'){
                alert('Boundary wall Availble or Not');
                return false;
              }
              
      if(!possession && propertyDataFirst.propertyType === 'plotLand'){
                alert('Expected Possession');
                return false;
              }
       if(!approvedBy && propertyDataFirst.propertyType === 'plotLand'){
                alert('Boundary wall Availble or Not');
                return false;
              }
    if (description === '') {
      alert("Please specify the unique aspect of your property.")
      return false;
    }

    if (propertyDataFirst.purpose === 'Project' && (faqText === '' || !faqText)) {
      alert("Please set the Answer")
      return false;
    }

    if (faqText) {
      dispatch(updateField({
        faq: buildFaqFromTextarea(
          propertyDataFirst.projectname,
          faqText
        )
      }));
    }


    return true
  }
  return (
    <>
      <h2 className="text-2xl font-medium mb-5">Tell us your property</h2>
    {/* Is this a plot or Land */}
    <div className={propertyDataFirst.propertyType === 'plotLand' ? '' : 'hidden'}>
      <p>Add Area Details</p>
      <div className="rounded border border-gray-300 text-gray-900 bg-gray-50 pt-2 relative">
          <div
            className={'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
          >
            <span>Ploat Area</span>
          </div>

          <input
            type='number' onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
            }} onWheel={(e) => e.target.blur()}
            value={area}
            onChange={(e) => handleAreaChange(e.target.value)}
            className="w-full py-2 ps-6 rounded-b outline-none"
            placeholder='Enter the Ploat Area'
          />
          
        <button
          type="button"
          id="unitDropdownButton"
          onClick={buildFun}
          className="flex items-center gap-1 text-white absolute top-2.5 end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 
                 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium 
                 rounded-lg text-sm px-4 py-2 cursor-pointer"
        >
          {ploatbuArea} <ChevronDownIcon className="w-5 h-5" />
        </button>
        {/* Dropdown Menu */}
       {buildUpdropdown && (
          <div className="absolute right-0 mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44">
            <ul
              className="py-2 text-sm text-gray-700 h-[200px] overflow-auto"
              aria-labelledby="unitDropdownButton"
            >
              {ploatSizeDropdown.map((item) => (
                <li key={item} >
                  <button type='button'
                    onClick={() => handleBuildPlotarea(item)}
                    className='w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer'>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        </div>

        {/* Is this a Property Dimensions */}
        <div className="rounded border border-gray-300 text-gray-900 bg-gray-50 mt-[20px] pt-2 relative">
          <div
            className={'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
          >
            <span>Length</span>
          </div>

          <input
            type='number' onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
            }} onWheel={(e) => e.target.blur()}
            value={length}
            onChange={(e) => handleLengthChange(e.target.value)}
            className="w-full py-2 ps-6 rounded-b outline-none"
            placeholder={`Enter the Length ${linearUnitMap[ploatbuArea]} (Optional)`}
          />
        </div>

        <div className="rounded border border-gray-300 text-gray-900 bg-gray-50 mt-[20px] pt-2 relative">
          <div
            className={'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
          >
            <span>Breadth</span>
          </div>

          <input
            type='number' onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
            }} onWheel={(e) => e.target.blur()}
            value={Breadth}
            onChange={(e) => handleBreadthChange(e.target.value)}
            className="w-full py-2 ps-6 rounded-b outline-none"
            placeholder={`Enter the Breadth ${linearUnitMap[ploatbuArea]} (Optional)`}
          />
        </div>
        
        {/* Is this Floors Details  */}
         <p className="font-medium text-lg mt-[20px]">Floor </p>
      <p className='font-medium text-xs text-gray-500'><span className={`${propertyDataFirst.purpose != 'Project' ? "hidden" : ''}`}>Floors allowed for construction</span><span className={`${propertyDataFirst.purpose === 'Project' ? "hidden" : ''}`}>Floors allowed for construction.</span></p>
      <div>
        <input type='text' className={`${propertyDataFirst.purpose === 'Project' ? "hidden" : 'outline-none border border-1 border-gray-200 mt-4 p-4 w-full'}`} value={plotFloorDetails} onChange={(e) => setPlotFloorDetails(e.target.value)} placeholder='Total Floor' />
        
      </div>

      {/* Is this is wall details */}
      <p className='font-medium text-lg mt-[20px]'>Is there a Boundary wall around the Property?</p>
            <div className="flex items-center gap-4 mt-4">
  {["Yes", "No"].map((item) => (
    <button
      key={item}
      type="button"
      onClick={() => setBoundary(item)}
      className={`px-6 py-2 rounded-full border transition
        ${
          boundary === item
            ? "bg-gray-300 text-black border-gray-300"
            : "border-gray-300 text-gray-700 cursor-pointer"
        }`}
    >
      {item}
    </button>
  ))}
</div>

      <p className='font-medium text-lg mt-[20px]'>No of Open Sides</p>
      <div className="flex items-center gap-4 mt-4">
  {["1", "2",'3','3+'].map((item) => (
    <button
      key={item}
      type="button"
      onClick={() => setOpenSides(item)}
      className={`px-6 py-2 rounded-full border transition
        ${
          openSides === item
            ? "bg-gray-300 text-black border-gray-300"
            : "border-gray-300 text-gray-700 cursor-pointer"
        }`}
    >
      {item}
    </button>
  ))}
</div>


{/* Is this is a Possession By */}

 <form className='w-full mx-auto mt-[20px]'>
          <label className="block mb-2 font-medium text-gray-900">
            Possession By
          </label>

          {/* DROPDOWN MODE */}
          {!manualPossession && (
            <>
              <select
                value={possession}
                onChange={(e) => setPossession(e.target.value)}
                className="cursor-pointer bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              >
                <option value="">Expected by</option>
                {underConcetraction.map((item, index) => (
                  <option key={index} value={item.name}>
                    {item.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setManualPossession(true)}
                className="mt-2 text-sm text-blue-600 hover:underline"
              >
                + Add manually
              </button>
            </>
          )}

          {/* MANUAL MODE */}
          {manualPossession && (
            <>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Month (e.g. March)"
                  value={manualMonth}
                  onChange={(e) => setManualMonth(e.target.value)}
                  className="border p-2 rounded w-1/2"
                />

                <input
                  type="number"
                  placeholder="Year (e.g. 2027)"
                  value={manualYear}
                  onChange={(e) => setManualYear(e.target.value)}
                  className="border p-2 rounded w-1/2"
                />
              </div>

              <div className="flex gap-3 mt-3">
                <button
                  type="button"
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
                  onClick={() => {
                    if (!manualMonth || !manualYear) return;
                    setPossession(`${manualMonth} ${manualYear}`);
                    setManualPossession(false);
                  }}
                >
                  Save
                </button>

                <button
                  type="button"
                  className="text-sm text-gray-600"
                  onClick={() => {
                    setManualPossession(false);
                    setManualMonth("");
                    setManualYear("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </>
          )}

          {/* possession MANUAL MODE */}
          {possession && !manualPossession && (
            <p className="text-sm text-green-600 mt-1">
              Selected: {possession}
            </p>
          )}

        </form>

        {/* Is this autohority part */}
      <p className='font-medium text-lg mt-[20px]'>Approved By</p>
      <div className="flex items-center gap-4 mt-4">
  {["YEIDA", "GNIDA",'UPAVP'].map((item) => (
    <button
      key={item}
      type="button"
      onClick={() => setApprovedBy(item)}
      className={`px-6 py-2 rounded-full border transition
        ${
          approvedBy === item
            ? "bg-gray-300 text-black border-gray-300"
            : "border-gray-300 text-gray-700 cursor-pointer"
        }`}
    >
      {item}
    </button>
  ))}
</div>

 <h3 className='font-medium text-xl mt-[20px]'> <span className='text-xl font-medium '>What makes your property unique</span></h3>
      <p className='text-xs font-medium  text-gray-500'>Adding description will increase your listing visibility</p>
      <div>
        <textarea id="message" rows="4" value={description} onInput={(e) => setDescription(e.currentTarget.value)} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500     my-5" placeholder="Share some details about your property like spacious rooms, well maintained facilities.." />
      </div>
    </div>

      <div className={propertyDataFirst.propertyType === 'plotLand' ? 'hidden' : ''}>
      <div className={`${propertyDataFirst.propertyType === 'plotLand' ? 'hidden' : ''}`}>
        <div className={`${propertyDataFirst.property === 'commercial' ? 'hidden' : ''}`}>
          <p className={`${propertyDataFirst.property === 'commercial' || propertyDataFirst.purpose === 'Project' ? 'hidden' : "text-sm font-medium"}`}>No of Bedrooms</p>
          <div className={`${propertyDataFirst.property === 'commercial' || propertyDataFirst.purpose === 'Project' ? 'hidden' : "my-3"}`}>
            {noOfBedroom.map((item, index) => (
              <button
                type="button"
                key={index}
                name={item.name}
                className={`${noBedroom === item.name ? "text-xs rounded-full bg-gray-100 p-3 mx-2 cursor-pointer" : "text-xs rounded-full border border-1 border-gray-300 p-3 mx-2 cursor-pointer"}`}
                onClick={(e) => setNoBedroom(e.currentTarget.name)}
              >
                {item.title}
              </button>
            ))}
          </div>


          <div className={`${propertyDataFirst.purpose === 'project' ? "my-2 rounded border border-gray-300 text-gray-900 bg-gray-50 pt-2" : 'hidden'}`}>
            <div
              className={!numFlats ? 'hidden' : ' text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
            >
              <span>Number of Flat's</span>
            </div>

            <input
              type='number' onKeyDown={(e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
              }} onWheel={(e) => e.target.blur()}
              value={numFlats}
              onChange={(e) => setNumFlats(e.currentTarget.value)}
              className="w-full py-2 ps-6 rounded-b outline-none"
              placeholder="Number of Flat's"
            />
          </div>
          <p className={`${propertyDataFirst.property === 'commercial' || propertyDataFirst.purpose === 'Project' ? 'hidden' : "text-sm font-medium"}`}>No of Bathrooms</p>
          <div className={`${propertyDataFirst.property === 'commercial' || propertyDataFirst.purpose === 'Project' ? 'hidden' : "my-3"}`}>
            {noOfBedroom.map((item, index) => (
              <button
                type="button"
                key={index}
                name={item.name}
                className={`${noBathroom === item.name ? "text-xs rounded-full bg-gray-100 p-3 mx-2 cursor-pointer" : "text-xs rounded-full border border-1 border-gray-300 p-3 mx-2 cursor-pointer"}`}
                onClick={(e) => setNoBathroom(e.currentTarget.name)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <p className={`${propertyDataFirst.property === 'commercial' || propertyDataFirst.purpose === 'Project' ? 'hidden' : "text-sm font-medium"}`}>Balconies</p>
          <div className={`${propertyDataFirst.property === 'commercial' || propertyDataFirst.purpose === 'Project' ? 'hidden' : "my-3"}`}>
            {balconies.map((item, index) => (
              <button
                type="button"
                key={index}
                name={item.name}
                className={`${noBalconies === item.name ? "text-xs rounded-full bg-gray-100 p-3 mx-2 cursor-pointer" : "text-xs rounded-full border border-1 border-gray-300 p-3 mx-2 cursor-pointer"}`}
                onClick={(e) => setNoBalconies(e.currentTarget.name)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className={`${propertyDataFirst.purpose === 'Project' ? 'hidden' : "font-medium"}`}>Add Area Details</p>
      <p className={`${propertyDataFirst.purpose === 'Project' ? 'hidden' : "font-light text-gray-500 text-sm"}`}>
        At least one area type is mandatory
      </p>

      {/* Input with Dropdown */}
      <div className={`${addsuperBuild ? "relative w-full my-5" : "hidden"}`}>

        <div className={`${propertyDataFirst.purpose === 'Project' ? "hidden" : "rounded border border-gray-300 text-gray-900 bg-gray-50 pt-2"}`}>
          <div
            className={`${!paPlotArea ? 'hidden' : 'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'} `}
          >
            <span>Super Build UP Area</span>
          </div>

          <input
            type='number' onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
            }} onWheel={(e) => e.target.blur()}
            value={paPlotArea}
            onChange={(e) => setPlotArea(e.currentTarget.value)}
            className={`${propertyDataFirst.purpose === 'Project' ? "hidden" : "w-full py-2 ps-6 rounded-b outline-none"}`}
            placeholder='Enter the Super Biuld up Area'
          />
        </div>

        <button
          type="button"
          id="unitDropdownButton"
          onClick={dropDownFun}
          className="flex items-center gap-1 text-white absolute end-2.5 bottom-2.5 bg-blue-700 
                  outline-none  font-medium 
                 rounded-lg text-sm px-4 py-2 cursor-pointer"
        >
          {plotarea} <ChevronDownIcon className="w-5 h-5" />
        </button>

        {/* Dropdown Menu */}
        {dropdown && (
          <div className="absolute right-0 mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44">
            <ul
              className="py-2 text-sm text-gray-700 ps-3 py-2 text-medium"
              aria-labelledby="unitDropdownButton"
            >
              {sizeDropdown.map((item) => (
                <li key={item} >
                  <button type='button'
                    onClick={() => handleSelect(item)}
                    className='w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer'>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className={`${propertyDataFirst.purpose === 'Project' ? 'hidden' : "relative w-full my-5"}`}>

        <div className="rounded border border-gray-300 text-gray-900 bg-gray-50 pt-2">
          <div
            className={!buArea ? 'hidden' : 'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
          >
            <span>Build Up Area</span>
          </div>

          <input
            type='number' onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
            }} onWheel={(e) => e.target.blur()}
            value={buArea}
            onChange={(e) => setBuArea(e.currentTarget.value)}
            className="w-full py-2 ps-6 rounded-b outline-none"
            placeholder='Enter the Build up area'
          />
        </div>

        <button
          type="button"
          id="unitDropdownButton"
          onClick={buildFun}
          className="flex items-center gap-1 text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 
                 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium 
                 rounded-lg text-sm px-4 py-2 cursor-pointer"
        >
          {buildarea} <ChevronDownIcon className="w-5 h-5" />
        </button>

        {/* Dropdown Menu */}
        {buildUpdropdown && (
          <div className="absolute right-0 mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44">
            <ul
              className="py-2 text-sm text-gray-700"
              aria-labelledby="unitDropdownButton"
            >
              {sizeDropdown.map((item) => (
                <li key={item} >
                  <button type='button'
                    onClick={() => handleBuild(item)}
                    className='w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer'>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className={`${propertyDataFirst.purpose === 'Project' ? "hidden" : "relative w-full mt-5"}`}>

        <div className={`${propertyDataFirst.purpose === 'Project' ? "hidden" : "rounded border border-gray-300 text-gray-900 bg-gray-50 pt-2"}`}>
          <div
            className={!caArea ? 'hidden' : 'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
          >
            <span>Carpet Area</span>
          </div>

          <input
            type='number' onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
            }} onWheel={(e) => e.target.blur()}
            value={caArea}
            onChange={(e) => setCaArea(e.currentTarget.value)}
            className="w-full py-2 ps-6 rounded-b outline-none"
            placeholder='Enter the Carpet Area'
          />
        </div>

        <button
          type="button"
          id="unitDropdownButton"
          onClick={carpetFun}
          className="flex items-center gap-1 text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 
                 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium 
                 rounded-lg text-sm px-4 py-2 cursor-pointer"
        >
          {carpet}<ChevronDownIcon className="w-5 h-5" />
        </button>

        {/* Dropdown Menu */}
        {carpetArea && (
          <div className="absolute right-0 mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44">
            <ul
              className="py-2 text-sm text-gray-700"
              aria-labelledby="unitDropdownButton"
            >
              {sizeDropdown.map((item) => (
                <li key={item} >
                  <button type='button'
                    onClick={() => handleCarpet(item)}
                    className='w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer'>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className='mb-5'>
        <p onClick={() => setAddSuperBuild(true)}><span className={`${addsuperBuild ? 'hidden' : 'font-bold text-blue-400 cursor-pointer text-[15px] ms-2'}`}>+ Add Super-Build Area</span></p>
      </div>

      <div className={`${propertyDataFirst.propertyType === 'office' ? '' : 'hidden'}`}>
        <p ><span className='font-medium text-lg'>Describe your office setup</span></p>
        <div className='flex justify-between my-2'>
          <div className="rounded border w-[49%] border-gray-300 text-gray-900 bg-gray-50 pt-2">
            <div
              className={!numSets ? 'hidden' : 'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
            >
              <span>Min. no. of Seats</span>
            </div>

            <input
              type='number' onKeyDown={(e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
              }} onWheel={(e) => e.target.blur()}
              value={numSets}
              onInput={(e) => setNumSeats(e.currentTarget.value)}

              className="w-full py-2 ps-6 rounded-b outline-none"
              placeholder='Min. no. of Seats'
            />
          </div>

          <div className="rounded border w-[48%] border-gray-300 text-gray-900 bg-gray-50 pt-2">
            <div
              className={!maxnumSets ? 'hidden' : 'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
            >
              <span>Max. no. of Seats</span>
            </div>

            <input
              type='number' onKeyDown={(e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
              }} onWheel={(e) => e.target.blur()}
              value={maxnumSets}
              onInput={(e) => setMaxnumSets(e.currentTarget.value)}
              className="w-full py-2 ps-6 rounded-b outline-none"
              placeholder='Max. no. of Seats'
            />
          </div>
        </div>

        <div className="rounded border w-[49%] border-gray-300 text-gray-900 bg-gray-50 pt-2">
          <div
            className={!numCabin ? 'hidden' : 'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
          >
            <span>Number of Cabin</span>
          </div>

          <input
            type='number' onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
            }} onWheel={(e) => e.target.blur()}
            value={numCabin}
            onInput={(e) => setNumCabin(e.currentTarget.value)}

            className="w-full py-2 ps-6 rounded-b outline-none"
            placeholder='Number of cabin'
          />
        </div>
        <div className='my-5'>
          <p className='my-2'><span className="font-medium text-lg my-5">No. of Meeting Rooms</span></p>
          <div className="rounded border border-gray-300 text-gray-900 bg-gray-50 pt-2">
            <div
              className={!mettingRoom ? 'hidden' : 'text-gray-400 font-medium h-[5px] text-xs px-2 rounded-t'}
            >
              <span>No of Meating Room</span>
            </div>

            <input
              type='number' onKeyDown={(e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(); // disable arrow keys
              }} onWheel={(e) => e.target.blur()}
              value={mettingRoom}
              onInput={(e) => setMettingRoom(e.currentTarget.value)}

              className="w-full py-2 ps-6 rounded-b outline-none"
              placeholder='No of Metting Rooms'
            />
          </div>
        </div>

        <div className="my-5">
          <p className="my-2"><span className="font-medium text-lg">Washrooms</span></p>
          <div className="flex">
            {washroomAvailable.map((item, index) => {
              return (
                <button name={item.name} key={index} onClick={(e) => setChoiseWashroom(e.currentTarget.name)}
                  className={`${choiseWashroom === item.name ? "text-sm mx-2 text-gray-500 font-normal my-2  p-2 rounded-full cursor-pointer bg-gray-100" : "text-sm mx-2 text-gray-500 font-normal my-2 border p-2 rounded-full cursor-pointer border-1 border-gray-200"}`}
                >{item.label}</button>
              )
            })}
          </div>

          <div className={`${choiseWashroom === 'Available' ? '' : 'hidden'}`}>

            <p className='flex'><span className='text-sm mt-1 font-medium text-gray-600'> No. of Private Washrooms</span><button className='px-2 text-gray-500 mt-1 text-2xl cursor-pointer' disabled={!privateWashroom}><GrSubtractCircle onClick={() => setPrivateWashroom(privateWashroom - 1)} /></button><span className='mt-1'>  {privateWashroom}</span><span className='px-1 text-gray-600 text-2xl  mt-2 cursor-pointer'><MdAddCircleOutline onClick={() => setPrivateWashroom(privateWashroom + 1)} /></span></p>
            <p className='flex'><span className='text-sm mt-1 font-medium text-gray-600'> No. of Public Washrooms</span><button className='px-2 text-gray-500 mt-1 text-2xl cursor-pointer' disabled={!publicWashroom}><GrSubtractCircle onClick={() => setPublicWashroom(publicWashroom - 1)} /></button><span className='mt-1'>  {publicWashroom}</span><span className='px-1 text-gray-600 text-2xl  mt-2 cursor-pointer'><MdAddCircleOutline onClick={() => setPublicWashroom(publicWashroom + 1)} /></span></p>

          </div>


        </div>

        <div className="my-5">
          <p className="my-2"><span className="font-medium text-lg">Conference Room</span></p>
          <div className="flex">
            {washroomAvailable.map((item, index) => {
              return (
                <button name={item.name} key={index} onClick={(e) => setChoiseConfrance(e.currentTarget.name)}
                  className={`${choiseConfrance === item.name ? "text-sm mx-2 text-gray-500 font-normal my-2  p-2 rounded-full cursor-pointer bg-gray-100" : "text-sm mx-2 text-gray-500 font-normal my-2 border p-2 rounded-full cursor-pointer border-1 border-gray-200"}`}
                >{item.label}</button>
              )
            })}
          </div>
        </div>

        <div className="my-5">
          <p className="my-2"><span className="font-medium text-lg">Recption Area</span></p>
          <div className="flex">
            {washroomAvailable.map((item, index) => {
              return (
                <button name={item.name} key={index} onClick={(e) => setRecptionArea(e.currentTarget.name)}
                  className={`${recptionarea === item.name ? "text-sm mx-2 text-gray-500 font-normal my-2  p-2 rounded-full cursor-pointer bg-gray-100" : "text-sm mx-2 text-gray-500 font-normal my-2 border p-2 rounded-full cursor-pointer border-1 border-gray-200"}`}
                >{item.label}</button>
              )
            })}
          </div>
        </div>

        <div className="my-5">
          <p className="my-2"><span className="font-medium text-lg">Pantry Type</span></p>
          <div className="flex">
            {pantryAvalible.map((item, index) => {
              return (
                <button name={item.name} key={index} onClick={(e) => setPantry(e.currentTarget.name)}
                  className={`${pantry === item.name ? "text-sm mx-2 text-gray-500 font-normal my-2  p-2 rounded-full cursor-pointer bg-gray-100" : "text-sm mx-2 text-gray-500 font-normal my-2 border p-2 rounded-full cursor-pointer border-1 border-gray-200"}`}
                >{item.label}</button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="my-2"><span className="font-medium text-lg">Please Select the facilities available</span></p>
          {faclities.map((item, index) => (
            <div key={index} className="flex items-center justify-between mb-2">
              <span className="text-gray-700">
                {item.label}
              </span>
              <div className="flex gap-4"><label className="flex item-center gap-1 cursor-pointer">
                <input type="radio"
                  name={item.name}
                  value="Avalible"
                  checked={facilities[item.name] === "Available"}
                  onChange={() => handleFacilityChange(item.name, "Available")}
                  className="accent-blue-500"
                />
                <span>Available</span>
              </label>

                <label className="flex items-center gap-1 cursor-pointer">
                  <input
                    type="radio"
                    name={item.name}
                    value="Not Available"
                    checked={facilities[item.name] === "Not Available"}
                    onChange={() => handleFacilityChange(item.name, "Not Available")}
                    className="accent-blue-500"
                  />
                  <span>Not Available</span>
                </label>
              </div>
            </div>
          ))}

        </div>

        <h3 className='text-xl font-medium my-5'>Fire Safety measure include</h3>
        <div className='flex flex-wrap '>
          {safetyMeasures.map((item, index) => {
            const isSelected = saftyFeature.includes(item.name);
            return (
              <button key={index}
                name={item.name}
                className={`${isSelected ? "bg-gray-100 mx-2 my-1 p-2 rounded-full cursor-pointer text-sm text-gray-500 font-normal" : "border mx-2 my-1 p-2 rounded-full cursor-pointer border-1 border-gray-400 text-sm text-gray-400 font-normal"}`}
                onClick={() => {
                  if (isSelected) {
                    // removes if already selected
                    setSaftyFeature(prev =>
                      prev.filter(name => name !== item.name)
                    )
                  } else {
                    setSaftyFeature(prev => [...prev, item.name]);
                  }
                }}
              >
                {isSelected ? (
                  <CheckOutlined />
                )
                  :
                  (
                    <PlusOutlined />
                  )
                }{item.label}
              </button>
            )
          })}
        </div>

        <div className="my-5">
          <p className="my-2"><span className="font-medium text-lg">Parking</span></p>
          <div className="flex">
            {washroomAvailable.map((item, index) => {
              return (
                <button name={item.name} key={index} onClick={(e) => setParking(e.currentTarget.name)}
                  className={`${parking === item.name ? "text-sm mx-2 text-gray-500 font-normal my-2  p-2 rounded-full cursor-pointer bg-gray-100" : "text-sm mx-2 text-gray-500 font-normal my-2 border p-2 rounded-full cursor-pointer border-1 border-gray-200"}`}
                >{item.label}</button>
              )
            })}
          </div>

          <div className={`${parking === 'Available' ? 'my-4' : 'hidden'}`}>
            {parkingAvailable.map((item, index) => (
              <label key={index} className='flex items-center gap-2 cursor-pointer' onChange={() => setParkingsA((prev) => prev.includes(item.name) ? prev.filter((p) => p !== item.name) : [...prev, item.name])}>
                <input type="checkbox" checked={parkingsA.includes(item.name)} className="w-4 h-4 accent-blue-600" />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </div>

      </div>


      <p className="font-medium text-lg">Floor Details</p>
      <p className='font-medium text-xs text-gray-500'><span className={`${propertyDataFirst.purpose != 'Project' ? "hidden" : ''}`}>Total no of floors in this Project</span><span className={`${propertyDataFirst.purpose === 'Project' ? "hidden" : ''}`}>Total no of floors and your floor details.</span></p>
      <div>
        <input type='text' className={`${propertyDataFirst.purpose === 'Project' ? "hidden" : 'outline-none border border-1 border-gray-200 my-4 p-4 w-full'}`} value={totalFloor} onChange={(e) => setTotalFloor(e.target.value)} placeholder='Total Floor' />
        <input type='text' className={`${propertyDataFirst.purpose === 'Project' ? 'outline-none border border-1 border-gray-200 my-4 p-4 w-full' : 'hidden'}`} value={projectTotalFloor} onChange={(e) => setProjectTotalFloor(e.target.value)} placeholder='Total Floor' />
        <div className={`${totalFloor > 1 ? 'block mb-5' : 'hidden'}`}>
          <FloorSelector maxPreset={totalFloor} onChange={handleFloorChange} />
        </div>
      </div>
      <div className={`${propertyDataFirst.purpose === 'pg' ? 'hidden' : 'block'}`}>
        <p className='font-medium text-lg'>Availability Status</p>
        <p className='text-xs text-gray-500'>You can select more than one.</p>
        <div className="flex">
          {availabilityStatus.map((item, index) => {
            return (
              <button name={item.name} key={index} onClick={(e) => { const name = e.currentTarget.name; setChoiseProperty((cur) => toggleStatus(cur, name)); }}
                className={`${hasStatus(availabestatus, item.name) ? "text-sm mx-2 text-gray-500 font-normal my-2  p-2 rounded-full cursor-pointer bg-gray-100" : "text-sm mx-2 text-gray-500 font-normal my-2 border p-2 rounded-full cursor-pointer border-1 border-gray-200"}`}
              >{item.label}</button>
            )
          })}
        </div>
        <label className="flex items-center gap-2 cursor-pointer my-3">
          <input
            type="checkbox"
            checked={hotScreen}
            onChange={(e) => setHotScreen(e.target.checked)}
            className="w-4 h-4 accent-blue-600"
          />
          <span className="text-sm font-medium text-gray-600">Mark as Hot Property</span>
        </label>
      </div>
      <div className={`${propertyDataFirst.purpose === 'pg' ? 'block' : 'hidden'}`}>
        <p className='font-medium text-lg my-3'>Availability From</p>
        <Space direction="vertical">
          <DatePicker onChange={onChange} />
        </Space>
        <p className='font-medium text-lg my-3'>Available For</p>
        <div className="flex  my-5">
          {availblefor.map((item, index) => {
            return (
              <button name={item.name} key={index}
                className={`${availablef === item.name ? 'text-sm text-gray-500 font-normal   p-2 mx-3 rounded-full cursor-pointer bg-gray-100' : 'mx-3 text-sm text-gray-500 font-normal  border p-2 rounded-full cursor-pointer border-1 border-gray-200'}`}
                onClick={(e) => setAvailablef(e.currentTarget.name)}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>
      <p className={`${hasStatus(availabestatus, 'Ready to move') ? 'font-medium text-lg my-5' : 'hidden'}`}>Age of Property</p>
      <div className="flex my-5">
        <div className={`${hasStatus(availabestatus, 'Ready to move') ? 'font-medium text-lg' : 'hidden'}`} >
          {ageOfProperty.map((item, index) => {
            return (
              <button
                key={index}
                name={item.name}
                className={`${ageProperty === item.name ? 'p-2 mx-2 text-sm font-normal bg-gray-100 cursor-pointer rounded-full' : 'cursor-pointer p-2 mx-2 text-sm font-normal border border-1 border-gray-300 rounded-full'}`}
                onClick={(e) => setAgeProperty(e.currentTarget.name)}
              >
                {item.label}</button>
            )
          })}
        </div>

        {/* possession section */}

        <form className={`${hasStatus(availabestatus, 'Under construction') || hasStatus(availabestatus, 'Pre Launch') ? 'w-full mx-auto' : 'hidden'}`}>
          <label className="block mb-2 font-medium text-gray-900">
            Possession By
          </label>

          {/* DROPDOWN MODE */}
          {!manualPossession && (
            <>
              <select
                value={possession}
                onChange={(e) => setPossession(e.target.value)}
                className="cursor-pointer bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
              >
                <option value="">Expected by</option>
                {underConcetraction.map((item, index) => (
                  <option key={index} value={item.name}>
                    {item.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setManualPossession(true)}
                className="mt-2 text-sm text-blue-600 hover:underline"
              >
                + Add manually
              </button>
            </>
          )}

          {/* MANUAL MODE */}
          {manualPossession && (
            <>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Month (e.g. March)"
                  value={manualMonth}
                  onChange={(e) => setManualMonth(e.target.value)}
                  className="border p-2 rounded w-1/2"
                />

                <input
                  type="number"
                  placeholder="Year (e.g. 2027)"
                  value={manualYear}
                  onChange={(e) => setManualYear(e.target.value)}
                  className="border p-2 rounded w-1/2"
                />
              </div>

              <div className="flex gap-3 mt-3">
                <button
                  type="button"
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
                  onClick={() => {
                    if (!manualMonth || !manualYear) return;
                    setPossession(`${manualMonth} ${manualYear}`);
                    setManualPossession(false);
                  }}
                >
                  Save
                </button>

                <button
                  type="button"
                  className="text-sm text-gray-600"
                  onClick={() => {
                    setManualPossession(false);
                    setManualMonth("");
                    setManualYear("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </>
          )}

          {/* possession MANUAL MODE */}
          {possession && !manualPossession && (
            <p className="text-sm text-green-600 mt-1">
              Selected: {possession}
            </p>
          )}

        </form>


      </div>
      <div className={`${propertyDataFirst.purpose === 'pg' ? 'hidden' : 'block'}`}>
        <p className='font-medium text-lg '>Ownership</p>
        <div className="flex justify-around my-5">
          {ownershipDetails.map((item, index) => {
            return (
              <button name={item.name} key={index}
                className={`${ownership === item.name ? 'text-sm text-gray-500 font-normal   p-2 rounded-full cursor-pointer bg-gray-100' : 'text-sm text-gray-500 font-normal  border p-2 rounded-full cursor-pointer border-1 border-gray-200'}`}
                onClick={(e) => setOwnership(e.currentTarget.name)}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className={`${propertyDataFirst.property === 'commercial' ? 'hidden' : ''}`}>
        <h3 className='text-xl font-medium my-5'>Reserved Parking <span className="font-light text-sm text-gray-400">(Optional)</span></h3>
        <div className='flex flex-wrap my-5'>
          <div className='mx-3'>
            <p className='font-light text-gray-400'>Covered Parking
              <div className="flex my-3">
                <button disabled={coverdParking <= 0} className={`${coverdParking <= 0 ? 'flex items-center justify-center w-10 h-10 text-2xl font-light text-gray-200 border border-gray-200 rounded-full cursor-not-allowed' : 'flex items-center justify-center w-10 h-10 text-2xl font-light text-gray-500 border border-gray-400 rounded-full cursor-pointer'}`} onClick={() => { coverdParking <= 0 ? setCoverdParking(0) : setCoverdParking(prev => prev - 1) }}>-</button>
                <p className='m-2'>{coverdParking}</p>
                <button className="flex items-center justify-center w-10 h-10 text-2xl font-light text-gray-500 border border-gray-400 rounded-full cursor-pointer" onClick={() => setCoverdParking(prev => prev + 1)}>+</button>
              </div>
            </p>
          </div>
          <div className='mx-3'>
            <p className='font-light text-gray-400'>Uncovered Parking
              <div className="flex my-3">
                <button className={`${uncoverdParking <= 0 ? 'flex items-center justify-center w-10 h-10 text-2xl font-light text-gray-200 border border-gray-200 rounded-full cursor-not-allowed' : 'flex items-center justify-center w-10 h-10 text-2xl font-light text-gray-500 border border-gray-400 rounded-full cursor-pointer'}`} onClick={() => { uncoverdParking <= 0 ? setUncoverdParking(0) : setUncoverdParking(prev => prev - 1) }}>-</button>
                <p className='m-2'>{uncoverdParking}</p>
                <button className="flex items-center justify-center w-10 h-10 text-2xl font-light text-gray-500 border border-gray-400 rounded-full cursor-pointer" onClick={() => setUncoverdParking(prev => prev + 1)}>+</button>
              </div>
            </p>
          </div>
        </div>
      </div>

      {/* ✅✅ FIXED: DYNAMIC OFFICES */}
      <div className={`${propertyDataFirst.purpose === 'Project' && propertyDataFirst.property !== 'residential' ? '' : 'hidden'}`}>
        <select
          className="border p-2 rounded"
          value={unitType}
          onChange={(e) => setUnitType(e.target.value)}
        >
          <option value="">Select Unit Type</option>
          <option value="Offices">Offices</option>
          <option value="Studio">Studio</option>
          <option value="Shop">Shop</option>
        </select>

        <input
          type="number"
          className="border p-2 rounded mt-4 mx-2"
          placeholder="How many units you want to add?"
          onChange={(e) => generateEntries(Number(e.target.value))}
          min="1"
        />


        <button
          onClick={() =>
            setEntries(prev => [...prev, { size: "", price: "" }])
          }
          className="bg-green-500 text-white px-4 py-2 rounded mt-4 mx-4 hidden"
        >
          Add Unit Entry
        </button>


        {entries.map((item, index) => (
          <div key={index} className="flex gap-2 mt-2 items-center">

            {/* SIZE INPUT */}
            <div>
              <input
                className="border p-2"
                placeholder="Size"
                value={item.size}
                onChange={(e) =>
                  setEntries(prev =>
                    prev.map((x, i) =>
                      i === index ? { ...x, size: e.target.value } : x
                    )
                  )
                }
                onBlur={() =>
                  setEntries(prev =>
                    prev.map((x, i) =>
                      i === index
                        ? { ...x, size: x.size === "" ? "0" : x.size }
                        : x
                    )
                  )
                }
              />
              <span className='text-xs font-medium'>sq.ft.</span>
            </div>

            {/* PRICE INPUT */}
            <div >
              <input
                className="border p-2"
                placeholder="Price"
                value={item.price}
                onChange={(e) =>
                  setEntries(prev =>
                    prev.map((x, i) =>
                      i === index ? { ...x, price: e.target.value } : x
                    )
                  )
                }
                onBlur={() =>
                  setEntries(prev =>
                    prev.map((x, i) =>
                      i === index
                        ? { ...x, price: x.price === "" ? "0" : x.price }
                        : x
                    )
                  )
                }
              />

              {/* PRICE FORMATTED */}
              <span className='text-xs font-medium'>{formatToCr(item.price)}</span>
            </div>

            {/* DELETE BUTTON */}
            <button
              className="text-red-500 font-bold px-2"
              onClick={() => handleDeleteEntry(index)}
            >
              Delete
            </button>

          </div>
        ))}






        <button
          className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
          onClick={() => {
            if (!unitType || entries.length === 0) return;

            const formattedItems = entries.map(e => ({
              area: Number(e.size),
              price: Number(e.price)
            }));

            setOfficeunit(prev => [
              ...prev,
              {
                name: unitType,
                icon: unitType === "Offices" ? computerTable : shop,
                items: formattedItems
              }
            ]);

            // Reset form after save
            setUnitType("");
            setEntries([]);
          }}
        >
          Save Unit
        </button>


        <div className='my-10'>
          {officeunit.length > 0 &&
            officeunit.map((unit, i) => (
              <div key={i} className="border p-3 my-2">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold">{unit.name}</h3>

                  {/* Delete Button */}
                  <button
                    className="text-red-500 font-bold"
                    onClick={() => handleDeleteUnit(i)}
                  >
                    Delete
                  </button>
                </div>

                {unit.items.map((item, idx) => (
                  <p key={idx}>
                    Area: {item.area} | Price: {item.price}
                  </p>
                ))}
              </div>
            ))
          }
        </div>



      </div>


      {/* ✅✅ FIXED: DYNAMIC UNITS */}
      <div className={`${propertyDataFirst.purpose === 'Project' && propertyDataFirst.property === 'residential' ? '' : 'hidden'}`}>

        <button
          onClick={() =>
            setUnits(prev => [
              ...prev,
              { id: Date.now(), specs: {}, selectedKey: "", value: "" }
            ])
          }
          className="bg-blue-600 text-white px-4 py-2 rounded my-4"
        >
          Add Apartment Unit
        </button>

        {units.map((unit, index) => (
          <div key={unit.id} className="border p-4 rounded my-4 bg-gray-50">
            <h2 className="text-lg font-bold">Unit {index + 1}</h2>

            {/* ✅ SELECT FIELD FIX */}
            <select
              className="border p-2 my-2 rounded"
              value={unit.selectedKey}
              onChange={(e) =>
                setUnits(prev =>
                  prev.map((u, i) =>
                    i === index ? { ...u, selectedKey: e.target.value } : u
                  )
                )
              }
            >
              <option value="">Select Field</option>
              <option value="bhk">BHK Type</option>
              <option value="areaMin">Area Min</option>
              <option value="areaMax">Area Max</option>
              <option value="priceMin">Price Min</option>
              <option value="priceMax">Price Max</option>
            </select>

            {/* ✅ VALUE INPUT FIX */}
            <input
              className="border p-2 ml-2 rounded"
              placeholder="Enter value"
              value={unit.value}
              onChange={(e) =>
                setUnits(prev =>
                  prev.map((u, i) =>
                    i === index ? { ...u, value: e.target.value } : u
                  )
                )
              }
            />

            {/* PRICE PREVIEW */}
            {(unit.selectedKey === "priceMin" || unit.selectedKey === "priceMax") &&
              unit.value && (
                <span className="text-xs text-gray-500 mt-1">
                  {formatPriceLabel(unit.value)}
                </span>
              )}

            {/* ✅ ADD FIELD FIX */}
            <button
              className="bg-green-500 text-white px-3 py-1 ml-2 rounded"
              onClick={() => {
                if (!unit.selectedKey || !unit.value) return;

                setUnits(prev =>
                  prev.map((u, i) =>
                    i === index
                      ? {
                        ...u,
                        specs: { ...u.specs, [u.selectedKey]: u.value },
                        selectedKey: "",
                        value: ""
                      }
                      : u
                  )
                );
              }}
            >
              Add
            </button>

            {/* SHOW SPECS */}
            <div className="mt-3">
              <h3 className="font-semibold mb-2">Specifications:</h3>

              {Object.entries(unit.specs).map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between bg-white border rounded px-3 py-2 mb-2"
                >
                  <p className="text-sm">
                    <strong>{k}:</strong> {v}
                  </p>

                  <div className="flex gap-2">
                    {/* EDIT */}
                    <button
                      className="text-blue-600 text-sm"
                      onClick={() => {
                        setUnits(prev =>
                          prev.map((u, i) =>
                            i === index
                              ? { ...u, selectedKey: k, value: v }
                              : u
                          )
                        );
                      }}
                    >
                      Edit
                    </button>

                    {/* DELETE */}
                    <button
                      className="text-red-600 text-sm"
                      onClick={() => {
                        setUnits(prev =>
                          prev.map((u, i) =>
                            i === index
                              ? {
                                ...u,
                                specs: Object.fromEntries(
                                  Object.entries(u.specs).filter(
                                    ([key]) => key !== k
                                  )
                                )
                              }
                              : u
                          )
                        );
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={`${propertyDataFirst.purpose === 'Project' ? 'flex flex-col' : 'hidden'}`}>
        <label className="font-medium">RERA Number</label>

        {/* Radio Buttons */}
        <div className="flex my-3">

          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              value="Available"
              name="reraStatus"
              checked={reraStatus === "Available"}
              onChange={() => handleStatusChange("Available")}
              className="w-4 h-4 cursor-pointer border border-gray-400 rounded-full"
            />
            <span className="ml-2 text-sm font-medium text-heading">Available</span>
          </label>

          <label className="flex items-center cursor-pointer ml-4">
            <input
              type="radio"
              value="Not Available"
              name="reraStatus"
              checked={reraStatus === "Not Available"}
              onChange={() => handleStatusChange("Not Available")}
              className="w-4 h-4 cursor-pointer border border-gray-400 rounded-full"
            />
            <span className="ml-2 text-sm font-medium text-heading">Not Available</span>
          </label>
        </div>

        {/* Conditional Input */}
        {reraStatus === "Available" && (
          <input
            type="text"
            placeholder="Enter RERA Number"
            value={reraNumber}
            onChange={(e) => handleInput(e.target.value)}
            className="mx-2 border border-gray-300 rounded outline-none w-[50%] my-2 px-2 py-1"
          />
        )}
      </div>
      <div className={propertyDataFirst.purpose === 'Project' ? '' : 'hidden'}>
        {/* Fill "What makes your property unique" + FAQ points from a Word file */}
        <div className='my-5 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-4'>
          <p className='text-sm font-medium text-gray-800'>Import content from Word</p>
          <p className='mt-1 text-xs text-gray-500'>
            Upload a .docx — text above the "Why you should consider …" heading (numbered like "1. Why…" is fine)
            goes to the description with its formatting, the heading becomes the FAQ question and each line below it an FAQ point.
          </p>
          <label className={`mt-3 inline-flex h-9 cursor-pointer items-center rounded-lg border border-blue-500 px-3 text-sm font-semibold text-blue-600 hover:bg-blue-50 ${docImporting ? 'pointer-events-none opacity-50' : ''}`}>
            <input type='file' accept='.docx' className='hidden' onChange={handleDocImport} disabled={docImporting} />
            {docImporting ? 'Reading…' : 'Upload Word file'}
          </label>
          {docImportMsg && (
            <p className={`mt-2 text-xs ${docImportMsg.type === 'error' ? 'text-red-600' : docImportMsg.type === 'warn' ? 'text-amber-700' : 'text-green-600'}`}>
              {docImportMsg.text}
            </p>
          )}
        </div>

        <h3><span className='text-xl font-medium'>Why You Should Consider {propertyDataFirst.projectname}</span></h3>
        <label className='mt-3 block text-xs font-medium text-gray-500'>FAQ question</label>
        <input
          type='text'
          value={faqQuestion}
          onChange={(e) => setFaqQuestion(e.target.value)}
          placeholder={defaultFaqQuestion(propertyDataFirst.projectname)}
          className='mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 outline-none focus:border-blue-500'
        />
        <div>
          <textarea id="message" rows="5" value={faqText} onInput={(e) => setFaqText(e.currentTarget.value)} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500     my-5" placeholder={`Enter FAQ points (one per line)
            Example:
            Prime location in Greater Noida
            Easy access to highways
            Modern amenities`} />
        </div>
      </div>


      <h3 className='font-medium text-xl'> <span className='text-xl font-medium'>What makes your property unique</span></h3>
      <p className='text-xs font-medium  text-gray-500'>Adding description will increase your listing visibility</p>
      <div>
        <textarea id="message" rows="4" value={description} onInput={(e) => setDescription(e.currentTarget.value)} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500     my-5" placeholder="Share some details about your property like spacious rooms, well maintained facilities.." />
      </div>
      </div>
    </>
  )
}
