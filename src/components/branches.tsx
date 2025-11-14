"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Pin } from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const Branches = () => {
  const branches = [
    {
      name: "Kitengela Branch",
      locationText: "GoalHub Sports Center",
      mapEmbedSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.402700173334!2d36.93912457508393!3d-1.5263259319355706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182fa12c8b0b0e0f%3A0xfad5967e60a96fde!2sThe%20Goalhub%20Sports%20and%20Fitness%20Center!5e0!3m2!1sen!2ske!4v1761885850339!5m2!1sen!2ske",
      trainingDays: [
        { day: "Tuesdays", startTime: "2:00 PM", endTime: "4:00 PM" },
        { day: "Thursdays", startTime: "2:00 PM", endTime: "4:00 PM" },
        { day: "Saturdays", startTime: "2:00 PM", endTime: "4:00 PM" },
      ],
    },
    {
      name: "Runda Branch",
      locationText: "Makini Runda Academy",
      mapEmbedSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127643.13801057942!2d36.74254278906252!3d-1.2636109441831498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3d3a2a62989b%3A0x3cdc9a95604cdf65!2sRegis%20Runda%20Academy!5e0!3m2!1sen!2ske!4v1761885892620!5m2!1sen!2ske",
      trainingDays: [
        { day: "Tuesdays", startTime: "2:00 PM", endTime: "4:00 PM" },
        { day: "Thursdays", startTime: "2:00 PM", endTime: "4:00 PM" },
        { day: "Saturdays", startTime: "2:00 PM", endTime: "4:00 PM" },
      ],
    },
    {
      name: "South B Branch",
      locationText: "Highway Secondary School",
      mapEmbedSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127643.13801057942!2d36.74254278906252!3d-1.2636109441831498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f11a5414bbaa1%3A0x4a2801887bfdb9b9!2sHighway%20Secondary%20School!5e0!3m2!1sen!2ske!4v1761885883604!5m2!1sen!2ske",
      trainingDays: [
        { day: "Monday", startTime: "9:00 AM,", endTime: "11:00 AM" },
        { day: "Wednesday", startTime: "9:00 AM,", endTime: "11:00 AM" },
        { day: "Saturday", startTime: "10:00 AM", endTime: "12:00 PM" },
      ],
    },
  ];

  return (
    <section className={cn("w-full py-12 px-4 sm:px-6 lg:px-8")}>
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
          Our Branches
        </h2>
        <p className="mt-2 text-gray-600 max-w-3xl mx-auto">
          We offer a range of academies for players of all ages and skill
          levels. Our academies are led by experienced and dedicated coaches who
          are passionate about developing young talent and helping players reach
          their full potential.
        </p>
      </div>
      <div className="flex flex-col gap-8 w-full">
        {branches.map((branch, index) => (
          <div
            key={Math.random().toString(36).substr(2, 9)}
            className={cn(
              "flex flex-col md:flex-row items-center gap-4 max-w-7xl border w-full mx-auto p-4 md:p-6 bg-white rounded-lg", // Removed shadow-md
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse",
            )}
          >
            <div className="flex flex-col gap-3  w-full h-full md:w-1/2  ">
              <h3 className="text-xl md:text-2xl font-semibold text-gray-900">
                {branch.name}
              </h3>
              <div className="flex items-center gap-2 text-gray-700">
                <Pin className="h-5 w-5 text-gray-500" />
                <p>{branch.locationText}</p>
              </div>{" "}
              {/* Close the location text div */}
              <div className="w-full  ">
                {/* Added margin top for spacing */}
                <div className="relative overflow-x-auto sm:rounded-lg">
                  {/* Removed shadow-md */}
                  <Table>
                    <TableCaption>Training Schedule</TableCaption>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Day</TableHead>
                        <TableHead>Start Time</TableHead>
                        <TableHead>End Time</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {branch.trainingDays.map((session) => (
                        <TableRow key={Math.random().toString(36).substr(2, 9)}>
                          <TableCell className="font-medium">
                            {session.day}
                          </TableCell>
                          <TableCell>{session.startTime}</TableCell>
                          <TableCell>{session.endTime}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
            {/* Embed Google Maps Iframe */}
            <div className={"w-full  md:w-1/2"}>
              <iframe
                src={branch.mapEmbedSrc}
                height="300"
                style={{ border: "0" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${branch.name}`}
                className=" rounded-lg w-full" // Removed shadow-md
              ></iframe>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Branches;
