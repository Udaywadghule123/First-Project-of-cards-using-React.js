import React from 'react'
import Card from './components/card'



const App = () => {
   const jobs = [
  {
    brandLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
    company: "Google",
    posted: "2 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Bangalore, India"
  },
  {
   
    brandLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
    company: "Apple",
    posted: "5 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Hyderabad, India"
  },
  {
   
    brandLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg",
    company: "Meta",
    posted: "1 week ago",
    post: "React Developer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$90/hr",
    location: "Mumbai, India"
  },
  {
    
    brandLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    company: "Amazon",
    posted: "3 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$85/hr",
    location: "Pune, India"
  },
  {
    
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV82MQpGtDLKUWKPdWlMDCMqbyP-pAiduHvL0Z3firrA&s=10",
    company: "Microsoft",
    posted: "10 days ago",
    post: "Cloud Engineer",
    tag1: "Hybrid",
    tag2: "Senior Level",
    pay: "$105/hr",
    location: "Noida, India"
  },
  {
    
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVrjNLdc96EC-wh8zkwU27CUTvRisRZ2VK5WVPpCtbvA&s=10",
    company: "Netflix",
    posted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Remote"
  },
  {
   
    brandLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
    company: "LinkedIn",
    posted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Hybrid",
    tag2: "Mid Level",
    pay: "$88/hr",
    location: "Bangalore, India"
  },
  {
   
    brandLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg",
    company: "Slack",
    posted: "4 weeks ago",
    post: "Product Designer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$98/hr",
    location: "Remote"
  },
  {
    
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTulhN8zK1P0YtAJSsv-GNQY9V_P-5XysMl44ukVfR1zQ&s=10",
    company: "Spotify",
    posted: "1 day ago",
    post: "Frontend React Developer",
    tag1: "Contract",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Delhi, India"
  },
  {
    
    brandLogo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    company: "GitHub",
    posted: "3 weeks ago",
    post: "Software Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Remote"
  },
];


  return (
    <>
      <div className="parent">

      {jobs.map(function(elem,index){
        return <div key={index}>
          <Card company={elem.company} brandLogo={elem.brandLogo} posted={elem.posted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
        </div>

      })}

      </div>

    </>

  )
}

export default App



// {/* <Card username="Amazon" time="5 days ago" title="Senior UI/UX Designer" type1="part-time" type2="Senior Level" price="$120/hr" location="Mumbai, India" />
//         <Card username="Google" time="5 days ago" title="Senior UI/UX Designer" type1="part-time" type2="Senior Level" price="$120/hr" location="Mumbai, India"/>
//         <Card username="Amazon" time="5 days ago" title="Senior UI/UX Designer" type1="part-time" type2="Senior Level" price="$120/hr" location="Mumbai, India"/>
//         <Card username="Amazon" time="5 days ago" title="Senior UI/UX Designer" type1="part-time" type2="Senior Level" price="$120/hr" location="Mumbai, India"/>
//         <Card username="Amazon" time="5 days ago" title="Senior UI/UX Designer" type1="part-time" type2="Senior Level" price="$120/hr" location="Mumbai, India"/>
//         <Card username="Amazon" time="5 days ago" title="Senior UI/UX Designer" type1="part-time" type2="Senior Level" price="$120/hr" location="Mumbai, India"/>
//         <Card username="Amazon" time="5 days ago" title="Senior UI/UX Designer" type1="part-time" type2="Senior Level" price="$120/hr" location="Mumbai, India"/>

//         */}
