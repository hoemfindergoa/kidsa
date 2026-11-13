import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Analytics } from "@vercel/analytics/react"
import Footer from '@/components/Footer';
import { Toaster } from "@/components/ui/sonner"
import Navbar from './navbar/navbar';
import { SpeedInsights } from "@vercel/speed-insights/next"
import logo from '../public/logo.png';
const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'http://localhost:3000'

export const metadata = {
  metadataBase: new URL(defaultUrl),
  title: 'Little Dreamers at Cambridge | Best Preschool, Play School & Daycare',
  description: 'Little Dreamers at Cambridge is a nurturing preschool, play school and daycare for children aged 2 to 6 years, offering Playgroup, Nursery, LKG and UKG with Montessori, experiential and play-based learning.',
  keywords: [
    "Little Dreamers at Cambridge", "Little Dreamers preschool", "Little Dreamers school", "Little Dreamers daycare",
    "best preschool", "best preschool near me", "best play school", "best play school near me", "best preschool school",
    "best nursery school", "best kindergarten", "best kids school", "best school for kids", "best school for children",
    "best daycare", "best daycare near me", "best child care", "best childcare center", "preschool", "preschool school",
    "preschool near me", "preschool for kids", "preschool for children", "preschool admission", "preschool admissions 2026",
    "preschool education", "preschool learning", "preschool activities", "preschool programs", "preschool classes",
    "preschool curriculum", "preschool teachers", "preschool education center", "early childhood education",
    "early childhood learning", "early education", "early learning", "early years education", "early years learning",
    "child development", "child education", "child care", "childcare", "daycare", "daycare center", "daycare for kids",
    "daycare for children", "daycare services", "daycare school", "daycare near me", "play school", "play school near me",
    "play school admission", "play school for kids", "play school for children", "playgroup", "play group",
    "playgroup school", "playgroup admission", "playgroup for kids", "playgroup for toddlers", "nursery", "nursery school",
    "nursery class", "nursery admission", "nursery education", "nursery learning", "LKG", "LKG school", "LKG admission",
    "LKG classes", "LKG education", "lower kindergarten", "UKG", "UKG school", "UKG admission", "UKG classes",
    "UKG education", "upper kindergarten", "kindergarten", "kindergarten school", "kindergarten admission",
    "kindergarten classes", "Montessori", "Montessori preschool", "Montessori school", "Montessori education",
    "Montessori learning", "Montessori activities", "Montessori method", "experiential learning", "experiential education",
    "play based learning", "play-based education", "activity based learning", "creative learning", "creative education",
    "holistic education", "holistic child development", "holistic learning", "innovative learning", "innovative education",
    "early literacy", "phonics", "storytelling", "art and craft", "sensory activities", "sensory learning",
    "motor skills development", "social skills development", "communication skills", "imagination", "creativity",
    "confidence building", "life skills", "school readiness", "kindergarten readiness", "child friendly school",
    "safe preschool", "safe daycare", "safe school", "caring preschool", "nurturing preschool", "nurturing daycare",
    "quality preschool", "quality education", "expert educators", "trained teachers", "personalized attention",
    "parent partnership", "parent teacher communication", "parent engagement", "CCTV daycare", "secure daycare",
    "child safety", "school safety", "nutritious meals", "nutritious snacks", "structured daycare", "flexible daycare",
    "daycare activities", "supervised play", "toddler activities", "toddler learning", "toddler school",
    "school for toddlers", "preschool for toddlers", "school for 2 year old", "school for 3 year old",
    "school for 4 year old", "school for 5 year old", "school for 6 year old", "education for toddlers",
    "learning for toddlers", "kids activities", "children activities", "kids learning", "children learning",
    "foundation education", "foundation learning", "lifelong learning", "creative expression", "curiosity learning",
    "imagination based learning", "child centered education", "child centered learning", "best preschool in Delhi",
    "best play school in Delhi", "best daycare in Delhi", "preschool in Delhi", "play school in Delhi",
    "nursery school in Delhi", "kindergarten in Delhi", "Montessori school in Delhi", "preschool in Janakpuri",
    "play school in Janakpuri", "daycare in Janakpuri", "preschool near Janakpuri", "school near Janakpuri",
    "best preschool in Janakpuri", "best play school in Janakpuri", "best daycare in Janakpuri", "preschool in New Delhi",
    "play school in New Delhi", "daycare in New Delhi", "nursery school in New Delhi", "kindergarten in New Delhi",
    "best preschool in New Delhi", "best play school in New Delhi", "best daycare in New Delhi", "preschool in Vijayawada",
    "play school in Vijayawada", "daycare in Vijayawada", "nursery school in Vijayawada", "kindergarten in Vijayawada",
    "Montessori school in Vijayawada", "best preschool in Vijayawada", "best play school in Vijayawada",
    "best daycare in Vijayawada", "preschool in Andhra Pradesh", "play school in Andhra Pradesh", "daycare in Andhra Pradesh",
    "preschool in Kanuru", "play school in Kanuru", "daycare in Kanuru", "best preschool in Kanuru", "preschool in Indore",
    "play school in Indore", "daycare in Indore", "nursery school in Indore", "kindergarten in Indore",
    "Montessori school in Indore", "best preschool in Indore", "best play school in Indore", "best daycare in Indore",
    "preschool in Madhya Pradesh", "play school in Madhya Pradesh", "daycare in Madhya Pradesh",
    "preschool near Airport Road Indore", "preschool near Airport Road", "kids school in Indore",
    "early childhood education in Indore",

    // ==========================================================
    // Preschool & Preschool Franchise - SEO Keywords (52 Locations)
    // ==========================================================

    // 1. Kanuru, Vijayawada (Andhra Pradesh)
    "best preschool in kanuru vijayawada", "preschool near kanuru", "play school in kanuru vijayawada",
    "nursery school admission in kanuru", "kindergarten in kanuru vijayawada", "daycare and preschool in kanuru",
    "top preschool in vijayawada", "preschool franchise in kanuru vijayawada", "best preschool franchise in kanuru",
    "low investment preschool franchise in kanuru", "play school franchise in vijayawada", "preschool franchise opportunity in andhra pradesh",
    "start a preschool in kanuru",

    // 2. Tirumala Reddy Nagar, Tirupati (Andhra Pradesh)
    "best preschool in tirumala reddy nagar tirupati", "preschool near tirumala reddy nagar", "play school in tirumala reddy nagar tirupati",
    "nursery school admission in tirumala reddy nagar", "kindergarten in tirumala reddy nagar tirupati", "daycare and preschool in tirumala reddy nagar",
    "top preschool in tirupati", "preschool franchise in tirumala reddy nagar tirupati", "best preschool franchise in tirumala reddy nagar",
    "low investment preschool franchise in tirumala reddy nagar", "play school franchise in tirupati", "start a preschool in tirumala reddy nagar",

    // 3. Pasighat (Arunachal Pradesh)
    "best preschool in pasighat", "preschool near pasighat", "play school in pasighat",
    "nursery school admission in pasighat", "kindergarten in pasighat", "daycare and preschool in pasighat",
    "top preschool in pasighat", "preschool franchise in pasighat", "best preschool franchise in pasighat",
    "low investment preschool franchise in pasighat", "play school franchise in pasighat", "preschool franchise opportunity in arunachal pradesh",
    "start a preschool in pasighat",

    // 4. Sohsarai, Bihar Sharif (Bihar)
    "best preschool in sohsarai bihar sharif", "preschool near sohsarai", "play school in sohsarai bihar sharif",
    "nursery school admission in sohsarai", "kindergarten in sohsarai bihar sharif", "daycare and preschool in sohsarai",
    "top preschool in bihar sharif", "preschool franchise in sohsarai bihar sharif", "best preschool franchise in sohsarai",
    "low investment preschool franchise in sohsarai", "play school franchise in bihar sharif", "preschool franchise opportunity in bihar",
    "start a preschool in sohsarai",

    // 5. Nangal Raya, Delhi (Delhi)
    "best preschool in nangal raya delhi", "preschool near nangal raya", "play school in nangal raya delhi",
    "nursery school admission in nangal raya", "kindergarten in nangal raya delhi", "daycare and preschool in nangal raya",
    "top preschool in delhi", "preschool franchise in nangal raya delhi", "best preschool franchise in nangal raya",
    "low investment preschool franchise in nangal raya", "play school franchise in delhi", "preschool franchise opportunity in delhi",
    "start a preschool in nangal raya",

    // 6. Santosh Park, Uttam Nagar (Delhi)
    "best preschool in santosh park uttam nagar", "preschool near santosh park", "play school in santosh park uttam nagar",
    "nursery school admission in santosh park", "kindergarten in santosh park uttam nagar", "daycare and preschool in santosh park",
    "top preschool in uttam nagar", "preschool franchise in santosh park uttam nagar", "best preschool franchise in santosh park",
    "low investment preschool franchise in santosh park", "play school franchise in uttam nagar", "start a preschool in santosh park",

    // 7. New Krishna Park, Delhi (Delhi)
    "best preschool in new krishna park delhi", "preschool near new krishna park", "play school in new krishna park delhi",
    "nursery school admission in new krishna park", "kindergarten in new krishna park delhi", "daycare and preschool in new krishna park",
    "preschool franchise in new krishna park delhi", "best preschool franchise in new krishna park", "low investment preschool franchise in new krishna park",
    "start a preschool in new krishna park",

    // 8. Anand (Gujarat)
    "best preschool in anand", "preschool near anand", "play school in anand",
    "nursery school admission in anand", "kindergarten in anand", "daycare and preschool in anand",
    "top preschool in anand", "preschool franchise in anand", "best preschool franchise in anand",
    "low investment preschool franchise in anand", "play school franchise in anand", "preschool franchise opportunity in gujarat",
    "start a preschool in anand",

    // 9. Eldeco Estate One, Panipat (Haryana)
    "best preschool in eldeco estate one panipat", "preschool near eldeco estate one", "play school in eldeco estate one panipat",
    "nursery school admission in eldeco estate one", "kindergarten in eldeco estate one panipat", "daycare and preschool in eldeco estate one",
    "top preschool in panipat", "preschool franchise in eldeco estate one panipat", "best preschool franchise in eldeco estate one",
    "low investment preschool franchise in eldeco estate one", "play school franchise in panipat", "preschool franchise opportunity in haryana",
    "start a preschool in eldeco estate one",

    // 10. Sector 18, Panipat (Haryana)
    "best preschool in sector 18 panipat", "preschool near sector 18", "play school in sector 18 panipat",
    "nursery school admission in sector 18", "kindergarten in sector 18 panipat", "daycare and preschool in sector 18",
    "preschool franchise in sector 18 panipat", "best preschool franchise in sector 18", "low investment preschool franchise in sector 18",
    "start a preschool in sector 18",

    // 11. Kathua (Jammu & Kashmir)
    "best preschool in kathua", "preschool near kathua", "play school in kathua",
    "nursery school admission in kathua", "kindergarten in kathua", "daycare and preschool in kathua",
    "top preschool in kathua", "preschool franchise in kathua", "best preschool franchise in kathua",
    "low investment preschool franchise in kathua", "play school franchise in kathua", "preschool franchise opportunity in jammu & kashmir",
    "start a preschool in kathua",

    // 12. Gandhi Nagar, Jammu (Jammu & Kashmir)
    "best preschool in gandhi nagar jammu", "preschool near gandhi nagar", "play school in gandhi nagar jammu",
    "nursery school admission in gandhi nagar", "kindergarten in gandhi nagar jammu", "daycare and preschool in gandhi nagar",
    "top preschool in jammu", "preschool franchise in gandhi nagar jammu", "best preschool franchise in gandhi nagar",
    "low investment preschool franchise in gandhi nagar", "play school franchise in jammu", "start a preschool in gandhi nagar",

    // 13. Udhampur (Jammu & Kashmir)
    "best preschool in udhampur", "preschool near udhampur", "play school in udhampur",
    "nursery school admission in udhampur", "kindergarten in udhampur", "daycare and preschool in udhampur",
    "top preschool in udhampur", "preschool franchise in udhampur", "best preschool franchise in udhampur",
    "low investment preschool franchise in udhampur", "play school franchise in udhampur", "start a preschool in udhampur",

    // 14. East Singhbhum (Jharkhand)
    "best preschool in east singhbhum", "preschool near east singhbhum", "play school in east singhbhum",
    "nursery school admission in east singhbhum", "kindergarten in east singhbhum", "daycare and preschool in east singhbhum",
    "top preschool in east singhbhum", "preschool franchise in east singhbhum", "best preschool franchise in east singhbhum",
    "low investment preschool franchise in east singhbhum", "play school franchise in east singhbhum", "preschool franchise opportunity in jharkhand",
    "start a preschool in east singhbhum",

    // 15. HMT Layout Mathikere, Bangalore (Karnataka)
    "best preschool in hmt layout mathikere bangalore", "preschool near hmt layout mathikere", "play school in hmt layout mathikere bangalore",
    "nursery school admission in hmt layout mathikere", "kindergarten in hmt layout mathikere bangalore", "daycare and preschool in hmt layout mathikere",
    "top preschool in bangalore", "preschool franchise in hmt layout mathikere bangalore", "best preschool franchise in hmt layout mathikere",
    "low investment preschool franchise in hmt layout mathikere", "play school franchise in bangalore", "preschool franchise opportunity in karnataka",
    "start a preschool in hmt layout mathikere",

    // 16. Mahaganapathy Nagar Gottigere, Bangalore (Karnataka)
    "best preschool in mahaganapathy nagar gottigere bangalore", "preschool near mahaganapathy nagar gottigere", "play school in mahaganapathy nagar gottigere bangalore",
    "nursery school admission in mahaganapathy nagar gottigere", "kindergarten in mahaganapathy nagar gottigere bangalore", "daycare and preschool in mahaganapathy nagar gottigere",
    "preschool franchise in mahaganapathy nagar gottigere bangalore", "best preschool franchise in mahaganapathy nagar gottigere", "low investment preschool franchise in mahaganapathy nagar gottigere",
    "start a preschool in mahaganapathy nagar gottigere",

    // 17. Dwarka Nagar, Raichur (Karnataka)
    "best preschool in dwarka nagar raichur", "preschool near dwarka nagar", "play school in dwarka nagar raichur",
    "nursery school admission in dwarka nagar", "kindergarten in dwarka nagar raichur", "daycare and preschool in dwarka nagar",
    "top preschool in raichur", "preschool franchise in dwarka nagar raichur", "best preschool franchise in dwarka nagar",
    "low investment preschool franchise in dwarka nagar", "play school franchise in raichur", "start a preschool in dwarka nagar",

    // 18. Naganathapura, Bangalore (Karnataka)
    "best preschool in naganathapura bangalore", "preschool near naganathapura", "play school in naganathapura bangalore",
    "nursery school admission in naganathapura", "kindergarten in naganathapura bangalore", "daycare and preschool in naganathapura",
    "preschool franchise in naganathapura bangalore", "best preschool franchise in naganathapura", "low investment preschool franchise in naganathapura",
    "start a preschool in naganathapura",

    // 19. Mysore (Karnataka)
    "best preschool in mysore", "preschool near mysore", "play school in mysore",
    "nursery school admission in mysore", "kindergarten in mysore", "daycare and preschool in mysore",
    "top preschool in mysore", "preschool franchise in mysore", "best preschool franchise in mysore",
    "low investment preschool franchise in mysore", "play school franchise in mysore", "start a preschool in mysore",

    // 20. Ramamurthy Nagar, Bangalore (Karnataka)
    "best preschool in ramamurthy nagar bangalore", "preschool near ramamurthy nagar", "play school in ramamurthy nagar bangalore",
    "nursery school admission in ramamurthy nagar", "kindergarten in ramamurthy nagar bangalore", "daycare and preschool in ramamurthy nagar",
    "preschool franchise in ramamurthy nagar bangalore", "best preschool franchise in ramamurthy nagar", "low investment preschool franchise in ramamurthy nagar",
    "start a preschool in ramamurthy nagar",

    // 21. Brindavan Nagar Mathikere, Bangalore (Karnataka)
    "best preschool in brindavan nagar mathikere bangalore", "preschool near brindavan nagar mathikere", "play school in brindavan nagar mathikere bangalore",
    "nursery school admission in brindavan nagar mathikere", "kindergarten in brindavan nagar mathikere bangalore", "daycare and preschool in brindavan nagar mathikere",
    "preschool franchise in brindavan nagar mathikere bangalore", "best preschool franchise in brindavan nagar mathikere", "low investment preschool franchise in brindavan nagar mathikere",
    "start a preschool in brindavan nagar mathikere",

    // 22. Bidar (Karnataka)
    "best preschool in bidar", "preschool near bidar", "play school in bidar",
    "nursery school admission in bidar", "kindergarten in bidar", "daycare and preschool in bidar",
    "top preschool in bidar", "preschool franchise in bidar", "best preschool franchise in bidar",
    "low investment preschool franchise in bidar", "play school franchise in bidar", "start a preschool in bidar",

    // 23. Haralur, Bangalore (Karnataka)
    "best preschool in haralur bangalore", "preschool near haralur", "play school in haralur bangalore",
    "nursery school admission in haralur", "kindergarten in haralur bangalore", "daycare and preschool in haralur",
    "preschool franchise in haralur bangalore", "best preschool franchise in haralur", "low investment preschool franchise in haralur",
    "start a preschool in haralur",

    // 24. ACS Layout, Bangalore (Karnataka)
    "best preschool in acs layout bangalore", "preschool near acs layout", "play school in acs layout bangalore",
    "nursery school admission in acs layout", "kindergarten in acs layout bangalore", "daycare and preschool in acs layout",
    "preschool franchise in acs layout bangalore", "best preschool franchise in acs layout", "low investment preschool franchise in acs layout",
    "start a preschool in acs layout",

    // 25. Medahalli, Bangalore (Karnataka)
    "best preschool in medahalli bangalore", "preschool near medahalli", "play school in medahalli bangalore",
    "nursery school admission in medahalli", "kindergarten in medahalli bangalore", "daycare and preschool in medahalli",
    "preschool franchise in medahalli bangalore", "best preschool franchise in medahalli", "low investment preschool franchise in medahalli",
    "start a preschool in medahalli",

    // 26. Bagnan (West Bengal)
    "best preschool in bagnan", "preschool near bagnan", "play school in bagnan",
    "nursery school admission in bagnan", "kindergarten in bagnan", "daycare and preschool in bagnan",
    "top preschool in bagnan", "preschool franchise in bagnan", "best preschool franchise in bagnan",
    "low investment preschool franchise in bagnan", "play school franchise in bagnan", "preschool franchise opportunity in west bengal",
    "start a preschool in bagnan",

    // 27. Pichhore, Shivpuri (Madhya Pradesh)
    "best preschool in pichhore shivpuri", "preschool near pichhore", "play school in pichhore shivpuri",
    "nursery school admission in pichhore", "kindergarten in pichhore shivpuri", "daycare and preschool in pichhore",
    "top preschool in shivpuri", "preschool franchise in pichhore shivpuri", "best preschool franchise in pichhore",
    "low investment preschool franchise in pichhore", "play school franchise in shivpuri", "preschool franchise opportunity in madhya pradesh",
    "start a preschool in pichhore",

    // 28. Lohegaon, Pune (Maharashtra)
    "best preschool in lohegaon pune", "preschool near lohegaon", "play school in lohegaon pune",
    "nursery school admission in lohegaon", "kindergarten in lohegaon pune", "daycare and preschool in lohegaon",
    "top preschool in pune", "preschool franchise in lohegaon pune", "best preschool franchise in lohegaon",
    "low investment preschool franchise in lohegaon", "play school franchise in pune", "preschool franchise opportunity in maharashtra",
    "start a preschool in lohegaon",

    // 29. Karodi, Nagpur (Maharashtra)
    "best preschool in karodi nagpur", "preschool near karodi", "play school in karodi nagpur",
    "nursery school admission in karodi", "kindergarten in karodi nagpur", "daycare and preschool in karodi",
    "top preschool in nagpur", "preschool franchise in karodi nagpur", "best preschool franchise in karodi",
    "low investment preschool franchise in karodi", "play school franchise in nagpur", "start a preschool in karodi",

    // 30. Kurla, Mumbai (Maharashtra)
    "best preschool in kurla mumbai", "preschool near kurla", "play school in kurla mumbai",
    "nursery school admission in kurla", "kindergarten in kurla mumbai", "daycare and preschool in kurla",
    "top preschool in mumbai", "preschool franchise in kurla mumbai", "best preschool franchise in kurla",
    "low investment preschool franchise in kurla", "play school franchise in mumbai", "start a preschool in kurla",

    // 31. Ganesh Nagar Dapodi, Pune (Maharashtra)
    "best preschool in ganesh nagar dapodi pune", "preschool near ganesh nagar dapodi", "play school in ganesh nagar dapodi pune",
    "nursery school admission in ganesh nagar dapodi", "kindergarten in ganesh nagar dapodi pune", "daycare and preschool in ganesh nagar dapodi",
    "preschool franchise in ganesh nagar dapodi pune", "best preschool franchise in ganesh nagar dapodi", "low investment preschool franchise in ganesh nagar dapodi",
    "start a preschool in ganesh nagar dapodi",

    // 32. Bhadrak (Odisha)
    "best preschool in bhadrak", "preschool near bhadrak", "play school in bhadrak",
    "nursery school admission in bhadrak", "kindergarten in bhadrak", "daycare and preschool in bhadrak",
    "top preschool in bhadrak", "preschool franchise in bhadrak", "best preschool franchise in bhadrak",
    "low investment preschool franchise in bhadrak", "play school franchise in bhadrak", "preschool franchise opportunity in odisha",
    "start a preschool in bhadrak",

    // 33. Mohalla Nanaksar, Tarn Taran (Punjab)
    "best preschool in mohalla nanaksar tarn taran", "preschool near mohalla nanaksar", "play school in mohalla nanaksar tarn taran",
    "nursery school admission in mohalla nanaksar", "kindergarten in mohalla nanaksar tarn taran", "daycare and preschool in mohalla nanaksar",
    "top preschool in tarn taran", "preschool franchise in mohalla nanaksar tarn taran", "best preschool franchise in mohalla nanaksar",
    "low investment preschool franchise in mohalla nanaksar", "play school franchise in tarn taran", "preschool franchise opportunity in punjab",
    "start a preschool in mohalla nanaksar",

    // 34. Mallanwala (Punjab)
    "best preschool in mallanwala", "preschool near mallanwala", "play school in mallanwala",
    "nursery school admission in mallanwala", "kindergarten in mallanwala", "daycare and preschool in mallanwala",
    "top preschool in mallanwala", "preschool franchise in mallanwala", "best preschool franchise in mallanwala",
    "low investment preschool franchise in mallanwala", "play school franchise in mallanwala", "start a preschool in mallanwala",

    // 35. Dugri Phase 2, Ludhiana (Punjab)
    "best preschool in dugri phase 2 ludhiana", "preschool near dugri phase 2", "play school in dugri phase 2 ludhiana",
    "nursery school admission in dugri phase 2", "kindergarten in dugri phase 2 ludhiana", "daycare and preschool in dugri phase 2",
    "top preschool in ludhiana", "preschool franchise in dugri phase 2 ludhiana", "best preschool franchise in dugri phase 2",
    "low investment preschool franchise in dugri phase 2", "play school franchise in ludhiana", "start a preschool in dugri phase 2",

    // 36. Peermuchalla, Zirakpur (Punjab)
    "best preschool in peermuchalla zirakpur", "preschool near peermuchalla", "play school in peermuchalla zirakpur",
    "nursery school admission in peermuchalla", "kindergarten in peermuchalla zirakpur", "daycare and preschool in peermuchalla",
    "top preschool in zirakpur", "preschool franchise in peermuchalla zirakpur", "best preschool franchise in peermuchalla",
    "low investment preschool franchise in peermuchalla", "play school franchise in zirakpur", "start a preschool in peermuchalla",

    // 37. VIP Road, Zirakpur (Punjab)
    "best preschool in vip road zirakpur", "preschool near vip road", "play school in vip road zirakpur",
    "nursery school admission in vip road", "kindergarten in vip road zirakpur", "daycare and preschool in vip road",
    "preschool franchise in vip road zirakpur", "best preschool franchise in vip road", "low investment preschool franchise in vip road",
    "start a preschool in vip road",

    // 38. Basant City, Ludhiana (Punjab)
    "best preschool in basant city ludhiana", "preschool near basant city", "play school in basant city ludhiana",
    "nursery school admission in basant city", "kindergarten in basant city ludhiana", "daycare and preschool in basant city",
    "preschool franchise in basant city ludhiana", "best preschool franchise in basant city", "low investment preschool franchise in basant city",
    "start a preschool in basant city",

    // 39. Cheema Chowk, Jalandhar (Punjab)
    "best preschool in cheema chowk jalandhar", "preschool near cheema chowk", "play school in cheema chowk jalandhar",
    "nursery school admission in cheema chowk", "kindergarten in cheema chowk jalandhar", "daycare and preschool in cheema chowk",
    "top preschool in jalandhar", "preschool franchise in cheema chowk jalandhar", "best preschool franchise in cheema chowk",
    "low investment preschool franchise in cheema chowk", "play school franchise in jalandhar", "start a preschool in cheema chowk",

    // 40. Amritsar (Punjab)
    "best preschool in amritsar", "preschool near amritsar", "play school in amritsar",
    "nursery school admission in amritsar", "kindergarten in amritsar", "daycare and preschool in amritsar",
    "top preschool in amritsar", "preschool franchise in amritsar", "best preschool franchise in amritsar",
    "low investment preschool franchise in amritsar", "play school franchise in amritsar", "start a preschool in amritsar",

    // 41. Phagwara (Punjab)
    "best preschool in phagwara", "preschool near phagwara", "play school in phagwara",
    "nursery school admission in phagwara", "kindergarten in phagwara", "daycare and preschool in phagwara",
    "top preschool in phagwara", "preschool franchise in phagwara", "best preschool franchise in phagwara",
    "low investment preschool franchise in phagwara", "play school franchise in phagwara", "start a preschool in phagwara",

    // 42. Mansarovar, Jaipur (Rajasthan)
    "best preschool in mansarovar jaipur", "preschool near mansarovar", "play school in mansarovar jaipur",
    "nursery school admission in mansarovar", "kindergarten in mansarovar jaipur", "daycare and preschool in mansarovar",
    "top preschool in jaipur", "preschool franchise in mansarovar jaipur", "best preschool franchise in mansarovar",
    "low investment preschool franchise in mansarovar", "play school franchise in jaipur", "preschool franchise opportunity in rajasthan",
    "start a preschool in mansarovar",

    // 43. Pratap Nagar, Jaipur (Rajasthan)
    "best preschool in pratap nagar jaipur", "preschool near pratap nagar", "play school in pratap nagar jaipur",
    "nursery school admission in pratap nagar", "kindergarten in pratap nagar jaipur", "daycare and preschool in pratap nagar",
    "preschool franchise in pratap nagar jaipur", "best preschool franchise in pratap nagar", "low investment preschool franchise in pratap nagar",
    "start a preschool in pratap nagar",

    // 44. Kanyakumari (Tamil Nadu)
    "best preschool in kanyakumari", "preschool near kanyakumari", "play school in kanyakumari",
    "nursery school admission in kanyakumari", "kindergarten in kanyakumari", "daycare and preschool in kanyakumari",
    "top preschool in kanyakumari", "preschool franchise in kanyakumari", "best preschool franchise in kanyakumari",
    "low investment preschool franchise in kanyakumari", "play school franchise in kanyakumari", "preschool franchise opportunity in tamil nadu",
    "start a preschool in kanyakumari",

    // 45. Gandhigramam (Tamil Nadu)
    "best preschool in gandhigramam", "preschool near gandhigramam", "play school in gandhigramam",
    "nursery school admission in gandhigramam", "kindergarten in gandhigramam", "daycare and preschool in gandhigramam",
    "top preschool in gandhigramam", "preschool franchise in gandhigramam", "best preschool franchise in gandhigramam",
    "low investment preschool franchise in gandhigramam", "play school franchise in gandhigramam", "start a preschool in gandhigramam",

    // 46. Hanamkonda (Telangana)
    "best preschool in hanamkonda", "preschool near hanamkonda", "play school in hanamkonda",
    "nursery school admission in hanamkonda", "kindergarten in hanamkonda", "daycare and preschool in hanamkonda",
    "top preschool in hanamkonda", "preschool franchise in hanamkonda", "best preschool franchise in hanamkonda",
    "low investment preschool franchise in hanamkonda", "play school franchise in hanamkonda", "preschool franchise opportunity in telangana",
    "start a preschool in hanamkonda",

    // 47. Uppal, Hyderabad (Telangana)
    "best preschool in uppal hyderabad", "preschool near uppal", "play school in uppal hyderabad",
    "nursery school admission in uppal", "kindergarten in uppal hyderabad", "daycare and preschool in uppal",
    "top preschool in hyderabad", "preschool franchise in uppal hyderabad", "best preschool franchise in uppal",
    "low investment preschool franchise in uppal", "play school franchise in hyderabad", "start a preschool in uppal",

    // 48. Nagaram, Secunderabad (Telangana)
    "best preschool in nagaram secunderabad", "preschool near nagaram", "play school in nagaram secunderabad",
    "nursery school admission in nagaram", "kindergarten in nagaram secunderabad", "daycare and preschool in nagaram",
    "top preschool in secunderabad", "preschool franchise in nagaram secunderabad", "best preschool franchise in nagaram",
    "low investment preschool franchise in nagaram", "play school franchise in secunderabad", "start a preschool in nagaram",

    // 49. Bheeramguda, Hyderabad (Telangana)
    "best preschool in bheeramguda hyderabad", "preschool near bheeramguda", "play school in bheeramguda hyderabad",
    "nursery school admission in bheeramguda", "kindergarten in bheeramguda hyderabad", "daycare and preschool in bheeramguda",
    "preschool franchise in bheeramguda hyderabad", "best preschool franchise in bheeramguda", "low investment preschool franchise in bheeramguda",
    "start a preschool in bheeramguda",

    // 50. Mahadevpuram Rapti Nagar, Gorakhpur (Uttar Pradesh)
    "best preschool in mahadevpuram rapti nagar gorakhpur", "preschool near mahadevpuram rapti nagar", "play school in mahadevpuram rapti nagar gorakhpur",
    "nursery school admission in mahadevpuram rapti nagar", "kindergarten in mahadevpuram rapti nagar gorakhpur", "daycare and preschool in mahadevpuram rapti nagar",
    "top preschool in gorakhpur", "preschool franchise in mahadevpuram rapti nagar gorakhpur", "best preschool franchise in mahadevpuram rapti nagar",
    "low investment preschool franchise in mahadevpuram rapti nagar", "play school franchise in gorakhpur", "preschool franchise opportunity in uttar pradesh",
    "start a preschool in mahadevpuram rapti nagar",

    // 51. Vasundhra, Ghaziabad (Uttar Pradesh)
    "best preschool in vasundhra ghaziabad", "preschool near vasundhra", "play school in vasundhra ghaziabad",
    "nursery school admission in vasundhra", "kindergarten in vasundhra ghaziabad", "daycare and preschool in vasundhra",
    "top preschool in ghaziabad", "preschool franchise in vasundhra ghaziabad", "best preschool franchise in vasundhra",
    "low investment preschool franchise in vasundhra", "play school franchise in ghaziabad", "start a preschool in vasundhra",

    // 52. Kasganj (Uttar Pradesh)
    "best preschool in kasganj", "preschool near kasganj", "play school in kasganj",
    "nursery school admission in kasganj", "kindergarten in kasganj", "daycare and preschool in kasganj",
    "top preschool in kasganj", "preschool franchise in kasganj", "best preschool franchise in kasganj",
    "low investment preschool franchise in kasganj", "play school franchise in kasganj", "start a preschool in kasganj",
  ],
  authors: [{ name: 'Little Dreamers at Cambridge' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: 'https://www.littledreamersatcambridge.com/',
  },
  openGraph: {
    type: 'website',
    title: 'Little Dreamers at Cambridge | Best Preschool, Play School & Daycare',
    description: 'Nurturing preschool, play school and daycare programs for children aged 2–6 years with Playgroup, Nursery, LKG, UKG, Montessori and experiential learning.',
    url: 'https://www.littledreamersatcambridge.com/',
    siteName: 'Little Dreamers at Cambridge',
    images: [
      {
        url: logo.src,
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    description: 'Best preschool, play school and daycare programs for children aged 2–6 years with nurturing, creative and experiential learning.',
  },
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WBRD6VBW');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-17825669915"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'AW-17825669915');
            `,
          }}
        />
        {/* <script async custom-element="amp-ad" src="https://cdn.ampproject.org/v0/amp-ad-0.1.js"></script> */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin='' />
        <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap" rel="stylesheet" />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WBRD6VBW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Navbar />

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <main className=''>
            <Analytics />
            <SpeedInsights />
          </main>
          {/* Meta Pixel Fallback */}
          {/* <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src="https://www.facebook.com/tr?id=1087526939518742&ev=PageView&noscript=1"
              alt=""
            />
          </noscript> */}
          {children}
        </ThemeProvider>
        <Toaster />
        <Footer />
        {/* <Sessioprovider/> */}

      </body>
    </html>
  )
} 
