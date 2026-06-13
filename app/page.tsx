import CarouselSlider from '../components/CarouselSlider';
import SanityCarousel from '../components/SanityCarousel';
import Testimonials from '../components/Testimonials';
import NewsAchievements from '../components/NewsAchievements';
import FacultyStoriesTabs from '../components/FacultyStoriesTabs';
import PlacementPartners from '../components/PlacementPartners';
import InformationDesk from '../components/InformationDesk';
import StatsBar from '../components/StatsBar';
import UpcomingEvents from '../components/UpcomingEvents';
import NoticeBoard from '../components/NoticeBoard';
import { getTestimonial, getCarousel } from '../lib/sanity';

export default async function Home() {
  const testimonials = await getTestimonial();
  const carouselSlides = await getCarousel();

  const pageContent = {
    heroHeading: 'To address the challenges faced by the Indian IT industry and the growth of the domestic IT market, the Ministry of Education (MoE), Government of India, intends to establish twenty Indian Institutes of Information Technology (IIIT)on a Not-for-profit Public Private Partnership (N-PPP) basis.',
    heroText:
      'The partners in setting up the IIITs would be the Ministry of Education (MoE), the governments of the respective States where each IIIT will be established, and the industry.',
  };

  const newsItems = [
    {
      id: '1',
      title: 'Faculty Development Program (FDP) on "AI-Driven Adaptive Optical & Wireless Communication Systems"',
      excerpt: 'Comprehensive FDP designed to enhance faculty expertise in cutting-edge optical and wireless communication technologies.',
      date: 'May 2024',
      category: 'news' as 'news',
    },
    {
      id: '2',
      title: 'EXTENSION OF LAST DATE FOR VARIOUS RESEARCH POSITION UNDER ANRF PAIR (Phase II)',
      excerpt: 'Extended application deadline for multiple research positions available under the ANRF PAIR Phase II program.',
      date: 'May 2024',
      category: 'news' as 'news',
    },
    {
      id: '3',
      title: 'Advertisement for various research positions under ANRF-PAIR (Phase II)',
      excerpt: 'Multiple research positions are now open for talented researchers under the ANRF-PAIR Phase II initiative.',
      date: 'April 2024',
      category: 'news' as 'news',
    },
    {
      id: '4',
      title: 'Advertisement for the Post of Project Associate-I under the Project SMDP-Chips to Startup (C2S)',
      excerpt: 'Project Associate-I positions available under the prestigious SMDP-Chips to Startup program.',
      date: 'April 2024',
      category: 'news' as 'news',
    },
    {
      id: '5',
      title: 'Office order of SC/ST Cell, EWS Cell and OBC Cell committees',
      excerpt: 'Official orders issued for the formation and operation of SC/ST, EWS, and OBC cell committees.',
      date: 'March 2024',
      category: 'news' as 'news',
    },
    {
      id: '6',
      title: 'Advertisement for various research positions under ANRF-PAIR',
      excerpt: 'Research positions available under the ANRF-PAIR program for qualified candidates.',
      date: 'March 2024',
      category: 'news' as 'news',
    },
   /*  {
      id: '7',
      title: 'Free Bus Service Commencement',
      excerpt: 'Free bus service has commenced for students and staff to facilitate easy commute to the campus.',
      date: 'February 2024',
      category: 'news' as 'news',
    },
    {
      id: '8',
      title: 'Please click here to reach IIIT PUNE Permanent campus',
      excerpt: 'Directions and information to reach the newly established IIIT PUNE permanent campus location.',
      date: 'January 2024',
      category: 'news' as 'news',
    }, */
  ];

  return (
    <>
      <section className="bg-slate-950 text-white py-14">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#F2C94C] mb-4">Welcome to IIIT Pune</p>
          <h1 className="text-xl sm:text-xl font-bold mb-4">
            {pageContent?.heroHeading ?? 'To address the challenges faced by the Indian IT industry and the growth of the domestic IT market, the Ministry of Education (MoE), Government of India, intends to establish twenty Indian Institutes of Information Technology (IIIT)on a Not-for-profit Public Private Partnership (N-PPP) basis.'}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-slate-200">
            {pageContent?.heroText ?? 'The partners in setting up the IIITs would be the Ministry of Education (MoE), the governments of the respective States where each IIIT will be established, and the industry.'}
          </p>
        </div>
      </section>

      <StatsBar />
      <SanityCarousel slides={carouselSlides} />
     {/*  <CarouselSlider /> */}
      <FacultyStoriesTabs />
      <NewsAchievements items={newsItems} />
      <UpcomingEvents />
      <InformationDesk />
      <Testimonials testimonials={testimonials} />
      <NoticeBoard />
      <PlacementPartners />
    </>
  );
}
