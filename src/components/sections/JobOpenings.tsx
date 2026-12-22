import jobs from "@/data/jobs";
import Button from "../global/button";
import Icon from "../global/Icon";

const JobOpenings = () => {
  return (
    <section
      id="job-openings"
      className="max-w-screen-xl mx-auto px-6 py-24 scroll-mt-8"
    >
      <div>
        <h2 className="font-medium text-[28px] md:text-[38px] text-green text-center md:text-left">
          Job Openings
        </h2>
        <p className="text-grey-70 font-light text-sm md:text-base text-center md:text-left mt-2.5 max-w-4xl">
          Explore exciting job openings at YourBank, where we value talent,
          innovation, and a passion for customer service. Join our team and be
          part of shaping a brighter future in the banking industry
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12 md:mt-16 items-start">
        {jobs.map((job) => (
          <JobCard key={job.title} job={job} />
        ))}
      </div>
    </section>
  );
};

export default JobOpenings;

interface JobType {
  title: string;
  location: string;
  department: string;
  about: string;
  requirements: string[];
}

const JobCard = ({ job }: { job: JobType }) => {
  return (
    <div className="bg-grey-11 border border-grey-15 rounded-[20px] p-6 lg:p-10">
      <h3 className="text-white font-medium text-xl md:text-2xl">
        {job.title}
      </h3>
      <div className="flex flex-wrap gap-2.5 mt-3.5">
        {[`Location: ${job.location}`, `Department: ${job.department}`].map(
          (tag) => (
            <span
              key={tag}
              className="bg-grey-10 border border-grey-15 rounded-full px-3.5 py-1.5 text-grey-70 font-light text-xs md:text-sm"
            >
              {tag}
            </span>
          )
        )}
      </div>

      <h4 className="text-white font-medium text-lg md:text-xl mt-8 md:mt-10">
        About This Job
      </h4>
      <p className="text-grey-70 font-light text-sm md:text-base mt-3.5">
        {job.about}
      </p>

      <h4 className="text-white font-medium text-lg md:text-xl mt-8">
        Requirements & Qualifications
      </h4>
      <ul className="mt-3.5 space-y-3.5">
        {job.requirements.map((requirement) => (
          <li
            key={requirement}
            className="flex items-start gap-2.5 text-grey-70 font-light text-sm md:text-base"
          >
            <span className="shrink-0 mt-0.5">
              <Icon name="job-bullet" alt="" size={2} />
            </span>
            {requirement}
          </li>
        ))}
      </ul>

      <div className="mt-8 md:mt-10">
        <Button>Apply Now</Button>
      </div>
    </div>
  );
};
