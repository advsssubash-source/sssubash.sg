"use strict";
const tamil = {
  "Open daily · 3 PM – 11 PM": "தினமும் பிற்பகல் 3 மணி முதல் இரவு 11 மணி வரை",
  "Choose a store": "கடையைத் தேர்வு செய்யுங்கள்",
  "Preferred time in Singapore (optional)": "வர விரும்பும் நேரம் (சிங்கப்பூர் நேரம், விருப்பம்)",
  "Home": "முகப்பு",
  "Shop": "கடை",
  "Repairs": "பழுதுபார்ப்பு",
  "About": "எங்களைப் பற்றி",
  "Gallery": "படங்கள்",
  "Reviews": "விமர்சனங்கள்",
  "Contact": "தொடர்பு",
  "Call Store": "அழைக்கவும்",
  "Phones & laptops.": "போன் & லேப்டாப்.",
  "Repairs & sales.": "விற்பனை & சேவை.",
  "We repair phones, laptops, speakers and other electronics down to the chip level. Visit us for pre-owned phones and laptop sales.": "போன், லேப்டாப், ஸ்பீக்கர் உள்ளிட்ட மின்னணு சாதனங்களைச் சிப் அளவிலும் பழுதுபார்க்கிறோம். பயன்படுத்திய போன்களும் லேப்டாப்களும் விற்பனைக்கு உள்ளன.",
  "Repair services": "பழுதுபார்ப்பு",
  "WhatsApp us": "WhatsApp",
  "Store · Raj +65 8299 5533 ↗": "கடை · ராஜ் +65 8299 5533 ↗",
  "Shop & repair": "விற்பனை & சேவை",
  "Phone repairs": "போன் சேவை",
  "Laptop repair": "லேப்டாப் பழுதுபார்ப்பு",
  "Screen damage, charging problems or slow performance? Tell us your model and what went wrong.": "திரை சேதமா, சார்ஜ் ஏறவில்லையா, வேகம் குறைந்துவிட்டதா? மாடலையும் பிரச்சினையையும் சொல்லுங்கள்.",
  "Ask about a repair": "செலவு கேட்க",
  "Pre-owned phones": "பயன்படுத்திய போன்கள்",
  "Looking for a second-hand phone? Ask about available models, storage, condition and prices.": "கிடைக்கும் மாடல்கள், சேமிப்புத் திறன், போனின் நிலை மற்றும் விலை பற்றி விசாரிக்கலாம்.",
  "Check phone stock": "மாடல்களை விசாரிக்க",
  "Laptop sales": "லேப்டாப் விற்பனை",
  "Tell us your budget and what you’ll use it for. We’ll help you compare laptop specs and prices.": "உங்கள் பட்ஜெட்டையும் பயன்பாட்டையும் சொல்லுங்கள். மாடல்களையும் விலைகளையும் ஒப்பிட உதவுகிறோம்.",
  "Ask about laptops": "லேப்டாப் பற்றி கேட்க",
  "Images are illustrative. Message us on WhatsApp for current stock and prices.": "படங்கள் மாதிரிக்காக மட்டுமே. தற்போதைய விலை மற்றும் இருப்பை WhatsApp மூலம் கேட்டறியலாம்.",
  "Electronics repair": "மின்னணு சாதனப் பழுதுபார்ப்பு",
  "Choose a service to request a quote.": "செலவை விசாரிக்க ஒரு சேவையைத் தேர்ந்தெடுக்கவும்.",
  "Phone & laptop motherboards": "போன் மற்றும் லேப்டாப் மதர்போர்டு",
  "If your phone or laptop won’t power on, charge or start up, ask us to check the motherboard.": "சாதனம் இயங்கவில்லையா, சார்ஜ் ஏறவில்லையா? மதர்போர்டைச் சோதிக்கக் கேளுங்கள்.",
  "Chip-level repair": "சிப் அளவிலான பழுதுபார்ப்பு",
  "We trace circuit faults and repair or replace damaged chips and small components where possible.": "மின்சுற்றில் உள்ள கோளாறுகளைக் கண்டறிந்து, முடிந்தால் பழுதான சிப் மற்றும் சிறிய உதிரிபாகங்களைச் சரிசெய்வோம் அல்லது மாற்றுவோம்.",
  "Speakers, woofers & subwoofers": "ஸ்பீக்கர், வூஃபர் மற்றும் சப்வூஃபர்",
  "No sound, weak bass or distortion? We repair branded, local and unbranded audio systems.": "சத்தம் வரவில்லையா, பாஸ் குறைவாக உள்ளதா? பிராண்டட், உள்ளூர் மற்றும் பெயரில்லாத ஆடியோ சாதனங்களையும் பழுதுபார்க்கிறோம்.",
  "Other electronics": "மற்ற மின்னணு சாதனங்கள்",
  "Tell us what stopped working. We’ll check whether we can repair your device and source any parts it needs.": "என்ன பிரச்சினை என்று சொல்லுங்கள். சரிசெய்ய முடியுமா, உதிரிபாகங்கள் கிடைக்குமா என்று பார்க்கிறோம்.",
  "Store · Raj +65 8299 5533": "கடை · ராஜ் +65 8299 5533",
  "Store · Raj": "கடை · ராஜ்",
  "WhatsApp · Subash": "WhatsApp · சுபாஷ்",
  "Message Now": "செய்தி அனுப்ப",
  "Location": "இடம்",
  "Google Reviews": "Google விமர்சனங்கள்",
  "Rated 5.0": "மதிப்பீடு 5.0",
  "Professional": "தொழில்முறை",
  "Electronics Repair": "மின்னணு சாதன சேவை",
  "ABOUT OUR SERVICE": "எங்கள் சேவை",
  "Electronics Repair at Sim Lim Square": "சிம் லிம் ஸ்கொயரில் மின்னணு சாதன சேவை",
  "SS Subash Communications & Mobiles Pte. Ltd. operates a dedicated electronics repair counter at Sim Lim Square, #02-57, Singapore.": "SS Subash Communications & Mobiles Pte. Ltd. சிங்கப்பூரில் Sim Lim Square, #02-57 என்ற இடத்தில் மின்னணு சாதனங்களைப் பழுதுபார்க்கிறது.",
  "We focus on careful diagnosis, transparent communication and practical repair solutions for customers.": "கோளாறைக் கண்டறிந்து, வாடிக்கையாளரிடம் தெளிவாக விளக்கி, பொருத்தமான தீர்வை வழங்குகிறோம்.",
  "Clear Diagnosis": "கோளாறு கண்டறிதல்",
  "Device problems are explained before repair.": "வேலையைத் தொடங்கும் முன் பிரச்சினையை விளக்குகிறோம்.",
  "Careful Handling": "கவனமான கையாளுதல்",
  "Every customer device is handled responsibly.": "ஒவ்வொரு சாதனத்தையும் பொறுப்புடன் கையாளுகிறோம்.",
  "Customer Support": "வாடிக்கையாளர் உதவி",
  "Call or WhatsApp us for repair assistance.": "போன் அல்லது WhatsApp மூலம் தொடர்புகொள்ளலாம்.",
  "View Contact Details →": "தொடர்பு விவரங்கள் →",
  "OUR SERVICES": "எங்கள் சேவைகள்",
  "Complete Mobile Repair Solutions": "மொபைல் போன் பழுதுபார்ப்பு",
  "Professional repair assistance for common mobile hardware and software problems.": "மொபைல் சாதனங்களின் வன்பொருள் மற்றும் மென்பொருள் பிரச்சினைகளுக்கு உதவுகிறோம்.",
  "Display Replacement": "திரை மாற்றம்",
  "Original LCD, OLED and quality compatible display replacement for supported models.": "பொருத்தமான மாடல்களுக்கு அசல் LCD, OLED மற்றும் மாற்றுத் திரைகள்.",
  "Battery Replacement": "பேட்டரி மாற்றம்",
  "Battery diagnosis and replacement for supported iPhone and Android devices.": "ஐபோன் மற்றும் ஆண்ட்ராய்டு போன்களுக்கு பேட்டரி சோதனை மற்றும் மாற்றம்.",
  "Charging Repair": "சார்ஜிங் பழுது",
  "Charging port, charging board and power-related mobile repair solutions.": "சார்ஜிங் போர்ட், போர்டு மற்றும் மின்சாரக் கோளாறுகளைச் சரிசெய்கிறோம்.",
  "Speaker & Microphone": "ஸ்பீக்கர் & மைக்",
  "Speaker, microphone, earpiece and headphone-jack troubleshooting and repair.": "ஸ்பீக்கர், மைக், இயர்பீஸ் மற்றும் ஹெட்போன் இணைப்பில் உள்ள கோளாறுகளைச் சரிசெய்கிறோம்.",
  "Camera Repair": "கேமரா பழுது",
  "Camera diagnosis and replacement assistance for supported mobile phone models.": "கேமரா சோதனை மற்றும் தேவைக்கேற்ப மாற்றம்.",
  "Software Solutions": "மென்பொருள் சேவை",
  "Software troubleshooting, update, restore and mobile performance solutions.": "மென்பொருள் புதுப்பித்தல், மீட்டமைத்தல் மற்றும் செயல்பாட்டுக் கோளாறுகளைச் சரிசெய்தல்.",
  "Account Recovery Guidance": "கணக்கு மீட்பு உதவி",
  "Gmail and iCloud recovery guidance with proper ownership verification.": "உரிமையை உறுதிசெய்த பிறகு Gmail மற்றும் iCloud கணக்குகளை மீட்க வழிகாட்டுகிறோம்.",
  "Hardware Diagnosis": "வன்பொருள் சோதனை",
  "Diagnosis and repair assistance for internal mobile hardware faults.": "போனின் உள்ளே உள்ள பாகங்களில் கோளாறுகளைக் கண்டறிகிறோம்.",
  "WHY CHOOSE US": "ஏன் எங்களைத் தேர்வு செய்யலாம்?",
  "Service You Can Trust": "நம்பகமான சேவை",
  "Experienced Service": "அனுபவம்",
  "Hands-on experience with different mobile brands and repair requirements.": "பல பிராண்டுகளின் போன்களைப் பழுதுபார்த்த அனுபவம்.",
  "Transparent Communication": "தெளிவான விளக்கம்",
  "Clear explanation before repair and no unnecessary work without approval.": "உங்கள் அனுமதியுடன் மட்டுமே வேலையைத் தொடங்குகிறோம்.",
  "Quality Focus": "தரத்தில் கவனம்",
  "Careful diagnosis, responsible handling and practical repair solutions.": "கவனமான சோதனை, பொறுப்பான கையாளுதல், பொருத்தமான தீர்வு.",
  "Convenient Support": "எளிய தொடர்பு",
  "Contact us easily through phone or WhatsApp before visiting the counter.": "கடைக்கு வரும் முன் அழைக்கலாம் அல்லது WhatsApp செய்யலாம்.",
  "OUR SERVICE SPACE": "எங்கள் கடை",
  "Professional Mobile Repair Environment": "சேவை மையம்",
  "Illustration of our repair counter at Sim Lim Square, #02-57.": "Sim Lim Square, #02-57 இல் உள்ள எங்கள் கடையின் மாதிரிப் படம்.",
  "Opening hours": "கடை திறந்திருக்கும் நேரம்",
  "Open daily · 10 AM – 10 PM": "தினமும் காலை 10 மணி முதல் இரவு 10 மணி வரை",
  "Special discounts every Sunday": "ஒவ்வொரு ஞாயிறும் சிறப்புத் தள்ளுபடி",
  "Visit Our Counter": "கடைக்கு வர",
  "CUSTOMER TRUST": "வாடிக்கையாளர் கருத்துகள்",
  "Rated 5.0 on Google": "Google மதிப்பீடு 5.0",
  "Based on customer reviews shown on our Google Business Profile.": "எங்கள் Google வணிகப் பக்கத்தில் உள்ள விமர்சனங்களின் அடிப்படையில்.",
  "Professional service, clear communication and helpful support.": "தொழில்முறை சேவை, தெளிவான விளக்கம், நல்ல உதவி.",
  "Google Customer": "Google வாடிக்கையாளர்",
  "Convenient mobile repair assistance…": "வசதியான மொபைல் சேவை…",
  "Quick response through phone and WhatsApp.": "போன் மற்றும் WhatsApp மூலம் விரைவான பதில்.",
  "REQUEST A REPAIR": "பழுது விசாரணை",
  "Tell Us About Your Device": "சாதன விவரங்கள்",
  "Complete the details below and send the repair request directly through WhatsApp.": "விவரங்களைப் பூர்த்தி செய்து WhatsApp மூலம் அனுப்புங்கள்.",
  "Repair service": "தேவையான சேவை",
  "Mobile phone repair": "மொபைல் போன் பழுதுபார்ப்பு",
  "Motherboard repair": "மதர்போர்டு பழுதுபார்ப்பு",
  "Speaker or woofer repair": "ஸ்பீக்கர் அல்லது வூஃபர் பழுது",
  "Other electronics repair": "மற்ற மின்னணு சாதனப் பழுது",
  "Not sure yet": "தெரியவில்லை",
  "Your Name": "உங்கள் பெயர்",
  "Device brand / model": "சாதனத்தின் பிராண்டு / மாடல்",
  "Device Problem": "சாதனத்தின் பிரச்சினை",
  "Send Request on WhatsApp": "WhatsApp மூலம் அனுப்ப",
  "CONTACT US": "தொடர்புக்கு",
  "Visit or Contact Our Service Counter": "எங்கள் கடையைத் தொடர்புகொள்ளுங்கள்",
  "Contact us before visiting to check repair availability and discuss your device issue.": "வரும் முன் தொடர்புகொண்டு சேவை கிடைக்குமா என உறுதிப்படுத்துங்கள்.",
  "Subash": "சுபாஷ்",
  "WhatsApp": "WhatsApp",
  "Chat with Subash": "சுபாஷிடம் பேச",
  "Email": "மின்னஞ்சல்",
  "Address": "முகவரி",
  "Open Google Maps": "Google Maps திறக்க",
  "FREQUENTLY ASKED QUESTIONS": "அடிக்கடி கேட்கப்படும் கேள்விகள்",
  "Repair Service Information": "சேவை விவரங்கள்",
  "Can I bring in a speaker without a brand or model number?": "பிராண்டு அல்லது மாடல் எண் இல்லாத ஸ்பீக்கரைக் கொண்டு வரலாமா?",
  "Yes. Send a photo of the speaker or woofer on WhatsApp and describe the fault. We can then advise you before you visit.": "ஆம். ஸ்பீக்கர் அல்லது வூஃபரின் படத்தையும் கோளாறு பற்றிய விவரத்தையும் WhatsApp மூலம் அனுப்புங்கள். வருவதற்கு முன்பே வழிகாட்டுகிறோம்.",
  "Does a motherboard fault mean I need a new board?": "மதர்போர்டில் கோளாறு என்றால் முழுவதையும் மாற்ற வேண்டுமா?",
  "Sometimes we can repair an individual chip or component. We need to inspect the board to confirm the fault, available parts and cost.": "சில நேரங்களில் ஒரு சிப் அல்லது பாகத்தை மட்டும் சரிசெய்யலாம். சோதனைக்குப் பிறகு கோளாறு, பாகங்கள் மற்றும் செலவை உறுதி செய்யலாம்.",
  "How can I request a repair quotation?": "பழுது பார்க்கும் செலவை எப்படிக் கேட்பது?",
  "Call or WhatsApp us with your device model and problem. We will provide initial guidance based on the information given.": "மாடல் மற்றும் பிரச்சினையை போன் அல்லது WhatsApp மூலம் கூறினால் ஆரம்ப ஆலோசனை வழங்குகிறோம்.",
  "Do you repair iPhone and Android phones?": "ஐபோன் மற்றும் ஆண்ட்ராய்டு போன்களைச் சரிசெய்கிறீர்களா?",
  "Yes. Repair availability depends on the phone model, required parts and the condition of the device.": "ஆம். மாடல், தேவையான பாகங்கள் மற்றும் சாதனத்தின் நிலையைப் பொறுத்து சேவை கிடைக்கும்.",
  "Where is the service counter located?": "கடை எங்கே உள்ளது?",
  "The service counter is located at 1 Rochor Canal Road, #02-57, Sim Lim Square, Singapore 188504.": "முகவரி 1 Rochor Canal Road, #02-57, Sim Lim Square, Singapore 188504.",
  "Should I contact you before visiting?": "வருவதற்கு முன்பு தொடர்புகொள்ள வேண்டுமா?",
  "Yes. Contacting us before visiting helps confirm service availability and required spare parts.": "ஆம். சேவையும் தேவையான பாகங்களும் கிடைக்குமா என்பதை முன்கூட்டியே உறுதிப்படுத்தலாம்.",
  "NEED HELP NOW?": "உதவி தேவையா?",
  "Contact Our Store": "எங்கள் கடையை அழைக்கவும்",
  "📞 Raj +65 8299 5533": "📞 ராஜ் +65 8299 5533",
  "💬 WhatsApp Us": "💬 WhatsApp",
  "Electronics repair, phone and laptop sales in Singapore.": "சிங்கப்பூரில் மின்னணு சாதனப் பழுதுபார்ப்பு, போன் மற்றும் லேப்டாப் விற்பனை.",
  "Quick Links": "விரைவு இணைப்புகள்",
  "About Us": "எங்களைப் பற்றி",
  "Services": "சேவைகள்",
  "Request a quote": "செலவு விசாரிக்க",
  "Subash +65 9174 1739": "சுபாஷ் +65 9174 1739",
  "Back to top ↑": "மேலே செல்ல ↑",
  "Dark mode": "இரவு நிறம்",
  "Looking for a device?": "சாதனம் வாங்க வேண்டுமா?",
  "Tell us your budget and preferred brand.": "பட்ஜெட்டையும் விருப்பமான பிராண்டையும் சொல்லுங்கள்.",
  "Find a phone": "போன் தேட",
  "Find a laptop": "லேப்டாப் தேட",
  "WHATSAPP ENQUIRY": "WhatsApp விசாரணை",
  "How can we help?": "என்ன உதவி வேண்டும்?",
  "Review your message before sending it to Subash. Visit times are requests until the store confirms.": "சுபாஷுக்கு அனுப்பும் முன் செய்தியைச் சரிபாருங்கள். கடையிலிருந்து பதில் வந்த பிறகே வருகை நேரம் உறுதியாகும்.",
  "What do you need?": "என்ன சேவை தேவை?",
  "Buy a pre-owned phone": "பயன்படுத்திய போன் வாங்க",
  "Buy a laptop": "லேப்டாப் வாங்க",
  "Brand": "பிராண்டு",
  "Model (optional)": "மாடல் (விருப்பம்)",
  "Model or device type": "மாடல் அல்லது சாதன வகை",
  "Main issue": "முக்கியப் பிரச்சினை",
  "Maximum budget (S$, optional)": "அதிகபட்ச பட்ஜெட் (S$, விருப்பம்)",
  "Additional details (optional)": "கூடுதல் தகவல் (விருப்பம்)",
  "Name (optional)": "பெயர் (விருப்பம்)",
  "Preferred date (optional)": "வர விரும்பும் தேதி (விருப்பம்)",
  "Preferred time in Singapore (10 AM – 10 PM, optional)": "வர விரும்பும் நேரம் (காலை 10 முதல் இரவு 10 வரை, சிங்கப்பூர் நேரம், விருப்பம்)",
  "Preview WhatsApp message": "WhatsApp செய்தியைப் பார்க்க",
  "Continue to WhatsApp ↗": "WhatsApp திறக்க ↗",
  "Clear form": "படிவத்தை அழிக்க",
  "Copy address": "முகவரியை நகலெடுக்க",
  "Save contact": "எண்களைச் சேமிக்க",
  "Share shop": "பகிர",
  "Search questions": "கேள்விகளைத் தேடுங்கள்",
  "Try speaker or motherboard": "ஸ்பீக்கர் அல்லது மதர்போர்டு",
  "No match. Try another word or contact us.": "வேறு சொல்லைத் தேடுங்கள் அல்லது எங்களைத் தொடர்புகொள்ளுங்கள்.",
  "Any brand / other": "எந்த பிராண்டும் / மற்றவை",
  "Other / not sure": "மற்றவை / தெரியவில்லை",
  "No power": "இயங்கவில்லை",
  "Liquid damage": "தண்ணீர் சேதம்",
  "Overheating": "அதிக சூடு",
  "No sound": "சத்தம் வரவில்லை",
  "Distorted sound": "சத்தம் தெளிவில்லை",
  "Weak bass": "பாஸ் குறைவு",
  "Keyboard / trackpad": "கீபோர்டு / டிராக்பேட்",
  "Slow performance": "வேகம் குறைவு",
  "Storage / RAM": "சேமிப்பு / RAM",
  "Call SS Subash Communications": "கடையை அழைக்க",
  "Call Raj at the store": "கடையில் ராஜை அழைக்க",
  "WhatsApp SS Subash Communications": "சுபாஷுக்கு WhatsApp செய்ய",
  "Open navigation menu": "பட்டியலைத் திறக்க",
  "Close navigation menu": "பட்டியலை மூட",
  "Ask about a repair on WhatsApp": "பழுது பற்றி WhatsApp மூலம் கேட்க",
  "Check phone stock on WhatsApp": "போன் இருப்பை WhatsApp மூலம் கேட்க",
  "Ask about laptops on WhatsApp": "லேப்டாப் பற்றி WhatsApp மூலம் கேட்க"
};
const byId = id => document.getElementById(id);
const all = selector => Array.from(document.querySelectorAll(selector));
const root = document.documentElement;
function preference(key,value) {
  try { if(value===undefined) return localStorage.getItem(key); localStorage.setItem(key,value); } catch {}
}
Object.assign(tamil, {
  "Select language":"மொழியைத் தேர்வு செய்யவும்", "Copied":"நகலெடுக்கப்பட்டது",
  "Main branch · Level 2, #02-57 · Look for RAJ MOBILES":"முதன்மைக் கிளை · 2வது தளம், #02-57 · RAJ MOBILES கடையைத் தேடுங்கள்",
  "Hello Subash,":"வணக்கம் சுபாஷ்,", "Model":"மாடல்", "Main issue":"முக்கிய பிரச்சனை",
  "Please share available models and prices.":"இருப்பில் உள்ள மாடல்களையும் விலையையும் சொல்லுங்கள்.",
  "Could you give me a repair estimate?":"பழுது பார்க்க எவ்வளவு செலவாகும்?",
  "Business websites":"வணிக இணையதளங்கள்", "Android & iOS apps":"Android & iOS செயலிகள்",
  "Online stores":"ஆன்லைன் கடைகள்", "Business software":"வணிக மென்பொருள்",
  "Business":"தொழில்", "Features":"வசதிகள்", "Preferred launch date":"தொடங்க விரும்பும் தேதி",
  "Storage and condition":"சேமிப்புத் திறன் மற்றும் நிலை", "Specifications":"விவரக்குறிப்புகள்",
  "Please send a quote.":"விலை விவரங்களை அனுப்பவும்."
});
const language = byId("language");
const savedLanguage = preference("ss-lang");
const locales = typeof shopLanguages === "undefined" ? [] : shopLanguages;
const translations = typeof shopTranslations === "undefined" ? {} : shopTranslations;
let locale = ["en","ta",...locales].includes(savedLanguage) ? savedLanguage : "en";
const hasTranslation = key => Object.hasOwn(tamil,key) || Object.hasOwn(translations,key);
const tr = text => locale === "ta" ? tamil[text] || text :
  translations[text]?.[locales.indexOf(locale)] || text;
const pick = (en,ta) => locale === "ta" ? ta : tr(en);
const originals=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()) {
  const node=walker.currentNode;
  const key=node.data.trim().replace(/\s+/g," ");
  if(!node.parentElement.closest("script,style,.it-ta,#language") && hasTranslation(key)) originals.push([node,key,node.data]);
}
const attributes=[];
for(const el of all("[placeholder],[aria-label],[alt]")) {
  for(const attr of ["placeholder","aria-label","alt"]) {
    const val=el.getAttribute(attr);
    if(val && hasTranslation(val)) attributes.push([el,attr,val]);
  }
}
const menu=byId("mainNavigation"), toggle=byId("menuButton");
function showMenu(open) {
  menu.classList.toggle("active",open);
  document.body.classList.toggle("menu-open",open);
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",tr(open?"Close navigation menu":"Open navigation menu"));
}
toggle.onclick=()=>showMenu(!menu.classList.contains("active"));
all("header a").forEach(a=>a.addEventListener("click",()=>showMenu(false)));
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && menu.classList.contains("active")) {showMenu(false);toggle.focus();}
});
window.addEventListener("resize",()=>{if(innerWidth>(locale==="en"?900:1250)) showMenu(false)});
byId("currentYear").textContent=new Date().getFullYear();
function theme(dark) {
  root.classList.toggle("night",dark);
  byId("theme").setAttribute("aria-pressed",String(dark));
}
theme(preference("ss-theme")==="night");
byId("theme").onclick=()=>{
  const dark=!root.classList.contains("night");
  theme(dark);preference("ss-theme",dark?"night":"day");
};
const questions=all(".faq-item");
function expand(item,state) {
  item.classList.toggle("active",state);
  item.querySelector("button").setAttribute("aria-expanded",String(state));
  item.querySelector(".faq-answer").hidden=!state;
}
questions.forEach(item=>{
  expand(item,false);
  item.querySelector("button").onclick=()=>{
    const open=!item.classList.contains("active");
    questions.forEach(q=>expand(q,q===item && open));
  };
});
function filterQuestions() {
  const term=byId("questionSearch").value.trim().toLowerCase();
  questions.forEach(q=>q.hidden=!q.textContent.toLowerCase().includes(term));
  byId("emptySearch").hidden=questions.some(q=>!q.hidden);
}
byId("questionSearch").oninput=filterQuestions;
const form=byId("bookingForm"), service=byId("repairType"), brand=byId("brandChoice"), issue=byId("issue"), visit=byId("visit");
const phones=["Apple","Samsung","Google","Xiaomi","Redmi","POCO","OPPO","vivo","OnePlus","Huawei","realme","Honor"];
const laptops=["Apple","Dell","HP","Lenovo","ASUS","Acer","MSI","Microsoft"];
const audio=["JBL","Sony","Bose","Yamaha","Marshall","Harman Kardon","Creative","Philips"];
const faults=all("[data-issue]").map(a=>a.dataset.issue);
const sgDate=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Singapore"}).format(new Date());
function options(el,items,keep) {
  const old=el.value;
  el.replaceChildren(...items.map(x=>new Option(tr(x),x)));
  if(keep && items.includes(old)) el.value=old;
}
function configure(keep=false) {
  const type=service.value, buy=type.startsWith("Buy"), speaker=type.startsWith("Speaker");
  const brands=speaker?audio:type.includes("laptop")?laptops:type.includes("phone")?phones:[...new Set([...phones,...laptops,...audio])];
  options(brand,["Any brand / other",...brands],keep);
  const issues=speaker?["No sound","Weak bass","Distorted sound","No power"]:type==="Laptop repair"?["No power","Display Replacement","Charging Repair","Battery Replacement","Keyboard / trackpad","Slow performance","Storage / RAM","Overheating","Liquid damage","Software Solutions"]:type==="Mobile phone repair"?[...faults,"No power","Liquid damage","Overheating"]:["No power","Charging Repair","Liquid damage","Overheating","No sound"];
  options(issue,["Other / not sure",...issues],keep);
  byId("issueGroup").hidden=buy;
  byId("budgetGroup").hidden=!buy;
  byId("budget").disabled=!buy;
  byId("phoneProblem").placeholder=buy?pick("Storage, usage or preferred features","சேமிப்புத் திறன், பயன்பாடு, விருப்பங்கள்"):pick("What happened? Please omit passwords and PINs.","என்ன நடந்தது? கடவுச்சொல், PIN சேர்க்க வேண்டாம்.");
  visit.min=sgDate();
  preview();
}
function message() {
  const lines=[pick("Hello Subash,","வணக்கம் சுபாஷ்,"),tr(service.value)];
  function field(label,value) { if(value) lines.push(label+" — "+value); }
  field(pick("Name","பெயர்"),byId("customerName").value.trim());
  if(brand.selectedIndex>0)field(tr("Brand"),brand.value);
  field(pick("Model","மாடல்"),byId("phoneModel").value.trim());
  if(!byId("budget").disabled) {
    if(byId("budget").value)field(pick("Budget","பட்ஜெட்"),"S$"+byId("budget").value);
    lines.push(pick("Please share available models and prices.","இருப்பில் உள்ள மாடல்களையும் விலையையும் சொல்லுங்கள்."));
  } else {
    if(issue.selectedIndex>0)field(tr("Main issue"),tr(issue.value));
    lines.push(pick("Could you give me a repair estimate?","பழுது பார்க்க எவ்வளவு செலவாகும்?"));
  }
  field(pick("Details","விவரம்"),byId("phoneProblem").value.trim());
  if(visit.value && byId("visitStore"))field(pick("Store","கடை"),byId("visitStore").value);
  if(visit.value)field(pick("Please confirm this visit (SGT)","வருகையை உறுதிப்படுத்தவும் (சிங்கப்பூர் நேரம்)"),visit.value+" "+byId("visitTime").value);
  return lines.join("\n");
}
function preview(){
  byId("timeGroup").hidden=!visit.value;
  const store=byId("visitStore"), time=byId("visitTime");
  if(store){
    const lodge=store.value==="Sungei Tengah Lodge";
    time.disabled=!visit.value;
    time.min=lodge?"15:00":"10:00";
    time.max=lodge?"23:00":"22:00";
    byId("visitHours").textContent=tr(lodge?"Open daily · 3 PM – 11 PM":"Open daily · 10 AM – 10 PM");
  }
  byId("draft").textContent=message();
}
service.onchange=()=>configure();
form.addEventListener("input",preview);
form.addEventListener("change",preview);
form.onreset=()=>setTimeout(()=>configure(),0);
all("[data-repair]").forEach(a=>a.addEventListener("click",()=>{
  service.value=a.dataset.repair;
  configure();
  if(a.dataset.issue)issue.value=a.dataset.issue;
  preview();
}));
form.onsubmit=e=>{
  e.preventDefault();
  visit.min=sgDate();
  if(form.reportValidity()) window.open("https://wa.me/6591741739?text="+encodeURIComponent(message()),"_blank","noopener,noreferrer");
};

const enquiries = all("a[data-enquiry]").map(a=>[a,a.href]);
function updateEnquiries(){
  for(const [link,original] of enquiries){
    if(locale==="en"){link.href=original;continue;}
    const item=link.dataset.enquiry;
    const lines=[tr("Hello Subash,"),tr(item)];
    if(item==="Laptop repair"){
      lines.push(tr("Could you give me a repair estimate?"),tr("Model")+":",tr("Main issue")+":");
    } else if(item.startsWith("Buy")){
      lines.push(tr("Please share available models and prices."),
        tr(item==="Buy a laptop"?"Specifications":"Storage and condition")+"?");
    } else {
      lines.push(tr("Please send a quote."),...["Business","Features","Preferred launch date"].map(k=>tr(k)+":"));
    }
    const url=new URL(original);
    url.searchParams.set("text",lines.join("\n"));
    link.href=url.href;
  }
}
function renderLanguage(){
  root.lang=locale;
  language.value=locale;
  originals.forEach(([node,key,raw])=>node.data=locale==="en"?raw:raw.replace(raw.trim(),()=>tr(key)));
  attributes.forEach(([el,key,value])=>el.setAttribute(key,tr(value)));
  byId("toolStatus").textContent="";
  byId("lodgeStatus").textContent="";
  byId("questionSearch").value="";
  showMenu(false);
  configure(true);
  filterQuestions();
  updateEnquiries();
}
language.onchange=()=>{
  locale=language.value;
  preference("ss-lang",locale);
  renderLanguage();
};
renderLanguage();

const address="Main branch · Level 2, #02-57 · Look for RAJ MOBILES\n1 Rochor Canal Road, Sim Lim Square, Singapore 188504";
const siteUrl="https://sssubash.sg/";
const statusBox=byId("toolStatus");
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    statusBox.textContent=pick("Copied","நகலெடுக்கப்பட்டது");
  } catch {statusBox.textContent=text;}
}
byId("copyAddress").onclick=()=>copy(address);
byId("shareShop").onclick=async()=>{
  const name="SS Subash Communications & Mobiles Pte. Ltd.";
  if(navigator.share){
    try {await navigator.share({title:name,text:name+" · "+address,url:siteUrl});return;}
    catch(e){if(e.name==="AbortError")return;}
  }
  await copy(name+"\n"+address+"\n"+siteUrl);
};
byId("saveShop").onclick=()=>{
  const card=["BEGIN:VCARD","VERSION:3.0","N:SS Subash Communications & Mobiles;;;;","FN:SS Subash Communications & Mobiles","ORG:SS Subash Communications & Mobiles Pte. Ltd.","TEL;TYPE=WORK,VOICE:+6582995533","TEL;TYPE=CELL,VOICE:+6591741739","EMAIL:sssubashmobiles@gmail.com","ADR;TYPE=WORK:;;1 Rochor Canal Road\\, #02-57\\, Sim Lim Square;Singapore;;188504;Singapore","NOTE:Store - Raj +65 8299 5533 / WhatsApp - Subash +65 9174 1739","URL:"+siteUrl,"END:VCARD",""].join("\r\n");
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob([card],{type:"text/vcard;charset=utf-8"}));
  link.download="SS-Subash.vcf";document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000);
};
const hero=document.querySelector(".showroom-devices");
const allowMotion=matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)");
hero.addEventListener("pointermove",e=>{
  if(!allowMotion.matches)return;
  const r=hero.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  hero.style.transform="perspective(1100px) rotateY("+x*10+"deg) rotateX("+(-y*8)+"deg)";
});
hero.addEventListener("pointerleave",()=>hero.style.removeProperty("transform"));

form.querySelector("button[type=submit]").disabled=false;
