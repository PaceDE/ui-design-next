export const cards = [
  {
    color: "bg-rosepink",
    outerCardProperties: {
      heading: "Start with Clarity",
      title: "Step into a better learning path.",
      description: "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth.",
      alignRight: true,
      imgUrl: "/image1.png",
      imgPosition: "left-[-49px]"
    },
    innerProperties: [
      {
        text: "Clarity unlocked—stickers, sips, and skills all in one go!",
        textWidth: "w-[241px]",
        textStyle: "absolute top-14 left-81.5",
        ImageComponent: () => (
          <>
            <img src="/wow1.png" className="absolute top-6 left-16.75" />
            <img src="/laptopguy.png" className="absolute left-6 top-4.5" />
            <img src="/wow2.png" className="absolute top-48 left-96" />
          </>
        )
      }
    ]
  },
  {
    color: "bg-blue",
    outerCardProperties: {
      heading: "Learn by Doing",
      title: "Practical skills, real projects.",
      description: "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery.",
      alignRight: false,
      imgUrl: "/image2.png",
      imgPosition: "left-[380px]"
    },
    innerProperties: [
      {
        text: "Focused faces—learning mode: ON!",
        textWidth: "w-[241px]",
        textStyle: "absolute top-9 left-20",
        ImageComponent: () => (
          <>
            <img src="/pair.png" className="absolute top-9.5 left-15.5" />
          </>
        )
      },
      {
        text: "Laptops, lessons, and a whole lot of growth!",
        textWidth: "w-[353px]",
        textStyle: "absolute top-10 left-29.5 text-center",
        ImageComponent: () => (
          <>
            <img src="/group.png" className="absolute top-6 left-2.5" />
          </>
        )
      }
    ]
  },
  {
    color: "bg-purple",
    outerCardProperties: {
      heading: "Get Mentored & Supported",
      title: "You're not learning alone.",
      description: "Stuck or need feedback? SkillShikshya’s community of mentors and learners has your back with live support, interactive discussions, and expert insights. You’re never on your own.",
      alignRight: true,
      imgUrl: "/image3.png",
      imgPosition: "top-[106px] left-[-49px]",
      textWidth: "w-[311px]"
    }
  },
  {
    color: "bg-brown",
    outerCardProperties: {
      heading: "Achieve & Showcase",
      title: "Build your portfolio,get job-ready.",
      description: "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
      alignRight: false,
      imgUrl: "/image4.png",
      imgPosition: "top-[56px] left-[318px]",
      textWidth: "w-[337px]"
    }
  }
]
