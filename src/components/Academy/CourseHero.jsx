import Image from "next/image";
import { Building2, MapPin } from "lucide-react";
import ApplyForm from "./ApplyForm";

// Uses course.hero (see coursesData.js) and falls back to the general course
// details until a course has its own hero copy.
export default function CourseHero({ course }) {
  const { hero } = course;

  return (
    // The top margin is the navbar's height, so the dark photo starts below it
    <section className="relative mt-[77px] md:mt-[89px] bg-[#0f1424] text-white overflow-hidden">
      <Image
        src={hero?.background ?? course.image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_35%]"
      />
      {/* Darkest behind the text, lighter towards the form */}
      <div className="absolute inset-0 bg-[#0f1424]/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0f1424]/95 lg:from-50% lg:to-[#0f1424]/50" />

      <div className="relative w-[92%] md:w-[90%] mx-auto py-14 lg:py-16 grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-12 xl:gap-20 items-center">
        <div>
          <p className="text-[20px] sm:text-[24px] font-black tracking-[-0.02em] text-[#ff4437]">
            {hero ? course.name : course.subtitle}
          </p>
          <h1 className="mt-3 max-w-[900px] text-balance text-[38px] sm:text-[50px] lg:text-[44px] xl:text-[54px] 2xl:text-[60px] font-black tracking-[-0.035em] leading-[1.06]">
            {hero ? hero.title : course.name}
          </h1>
          {hero && (
            <p className="mt-5 max-w-2xl text-pretty text-[19px] sm:text-[21px] font-bold leading-[1.45]">
              {hero.tagline}
            </p>
          )}
          <p className="mt-4 max-w-2xl text-[16px] sm:text-[17px] text-white/80 leading-[1.7]">
            {hero ? hero.text : course.description}
          </p>

          <div className="mt-8 space-y-3 text-[15px] sm:text-[16px] font-semibold leading-relaxed">
            <p className="flex items-start gap-3">
              <Building2 className="w-5 h-5 mt-0.5 shrink-0 text-[#ff4437]" />
              Established in 2015 | Powered by Jetnetix Solutions — AI &amp;
              Software Company
            </p>
            <p className="flex items-start gap-3">
              <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#ff4437]" />
              100% Physical / On-Site Training | Karachi, Pakistan
            </p>
          </div>
        </div>

        <ApplyForm slug={course.slug} courseName={course.name} />
      </div>
    </section>
  );
}
