"use client";
import React from 'react';
import { SubtitleItems } from '../SubtitleItems';
import { BtnLearnMore } from '../BtnLearnMore';


export type PracticalAreaItemProps = {
      title: string,
      description: string
}

const PracticalAreaItem: React.FC<PracticalAreaItemProps> = ({ title, description }) => {
      return (
            <section className=" flex flex-col items-center gap-10 ">
                  <section className=" flex items-end justify-between py-9 w-full max-w-125 border-b border-Gold bg-transparent ">
                        <section className="">
                              <SubtitleItems text={title} variants={'secondary'} />
                              <p className=" text-ItemBlue text-sm "> {description} </p>
                        </section>
                        <BtnLearnMore title={'Learn more'} white />
                  </section>
            </section>


      );
};

export default PracticalAreaItem;
