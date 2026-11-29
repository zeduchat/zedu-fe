import Link from "next/link";
import { BookOpen, MessagesSquare, Link2 } from "lucide-react";

type LmsCompanionSectionProps = {
  /** Who the page speaks to, e.g. "universities" or "schools". */
  audience: string;
};

const columns = [
  {
    icon: MessagesSquare,
    title: "Zedu handles the conversation",
    points: [
      "Course and class channels for announcements and questions",
      "Threaded discussions so answers don't get lost",
      "Direct messages between staff and students",
    ],
  },
  {
    icon: BookOpen,
    title: "Your LMS keeps the records",
    points: [
      "Gradebook and marks",
      "Formal assignment submissions",
      "Official course materials and enrolment",
    ],
  },
];

/**
 * Explains how Zedu sits next to an institution's existing LMS (Canvas,
 * Moodle, Google Classroom, Blackboard) instead of replacing it. Only lists
 * what the product does today: no integration is claimed.
 */
export const LmsCompanionSection = ({ audience }: LmsCompanionSectionProps) => (
  <section
    aria-labelledby="lms-companion-heading"
    className="relative isolate overflow-hidden space-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16"
  >
    <div className="flex flex-col items-center text-center gap-4">
      <h2
        id="lms-companion-heading"
        className="text-3xl font-semibold leading-tight text-[#1f2530] sm:text-4xl lg:text-[44px] lg:leading-[1.12]"
      >
        Works Alongside Your LMS
      </h2>
      <p className="max-w-[95%] text-sm text-neutral-600 sm:max-w-[90%] sm:text-base md:max-w-[65%] lg:max-w-[45%] lg:text-lg">
        Zedu doesn&apos;t replace Canvas, Moodle, Google Classroom or
        Blackboard. Most {audience} keep their LMS for grades and submissions,
        and use Zedu as the communication layer around it.
      </p>
    </div>

    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
      {columns.map((column) => {
        const Icon = column.icon;
        return (
          <div
            key={column.title}
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6"
          >
            <Icon
              aria-hidden="true"
              className="text-primary-500"
              size={28}
              strokeWidth={1.5}
            />
            <h3 className="text-lg font-semibold text-[#1f2530]">
              {column.title}
            </h3>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-600">
              {column.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>

    <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
      <p className="flex items-start gap-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
        <Link2
          aria-hidden="true"
          className="mt-1 shrink-0 text-primary-500"
          size={18}
        />
        <span>
          To connect the two today, share LMS links, files and deadlines in the
          right channel, then discuss them in threads where everyone can see the
          answer.
        </span>
      </p>
      <p className="text-sm text-neutral-600">
        Comparing Zedu with Google Classroom?{" "}
        <Link
          href="/alternatives/google-classroom"
          className="font-medium text-primary-500 underline-offset-2 hover:underline"
        >
          See how they compare
        </Link>
      </p>
    </div>
  </section>
);
