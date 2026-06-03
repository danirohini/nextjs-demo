import CarouselSlider from '../components/CarouselSlider';
import Testimonials from '../components/Testimonials';
import NewsAchievements from '../components/NewsAchievements';
import { getTestimonial } from '../lib/sanity';

export default async function Home() {
  const testimonials = await getTestimonial();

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
          <h6 className="text-xl sm:text-xl font-bold mb-4">
            {pageContent?.heroHeading ?? 'To address the challenges faced by the Indian IT industry and the growth of the domestic IT market, the Ministry of Education (MoE), Government of India, intends to establish twenty Indian Institutes of Information Technology (IIIT)on a Not-for-profit Public Private Partnership (N-PPP) basis.'}
          </h6>
          <p className="mx-auto max-w-3xl text-lg text-slate-200">
            {pageContent?.heroText ?? 'The partners in setting up the IIITs would be the Ministry of Education (MoE), the governments of the respective States where each IIIT will be established, and the industry.'}
          </p>
        </div>
      </section>

      <CarouselSlider />
      <NewsAchievements items={newsItems} />
      <Testimonials testimonials={testimonials} />
      <div className="px-6 py-2 max-w-7xl mx-auto">
        <section className="rounded-[2rem] border border-slate-200/20 bg-white/90 dark:border-slate-700/50 dark:bg-slate-950/90 p-10 shadow-xl shadow-slate-900/5 dark:shadow-slate-950/40 backdrop-blur-xl">
          <div className="text-center mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-[#1D4E89] dark:text-brand-200 mb-3">Placement Partners</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">Where our students are placed</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Leading companies that hire IIIT Pune graduates, showcasing our strong industry connections.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center justify-center">
            {['Infosys', 'Deloitte', 'IBM', 'TCS', 'Capgemini', 'Wipro'].map((company) => (
              <div key={company} className="flex h-20 items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 text-center text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                {company}
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
