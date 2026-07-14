import React, { useState, useEffect } from "react"
import cx from "classnames"
import Tilt from 'react-parallax-tilt'
import "./banner.css"

const localSandwiches = [
  {
    recordId: "proj-1",
    data: {
      Description: "REPO-LENS — AI RAG Chat Extension for GitHub",
      BannerLink: "https://github.com/Swapnil-Ghosh06/REPO-LENS",
      Color: "#4f46e5",
      Cover: [{ thumbnails: { large: { url: "/assets/darkmode.png" } } }]
    }
  },
  {
    recordId: "proj-2",
    data: {
      Description: "GhostEmployee — Autonomous AI Slack Agent & Queue",
      BannerLink: "https://github.com/Swapnil-Ghosh06/Ghost-employee",
      Color: "#3e2723",
      Cover: [{ thumbnails: { large: { url: "/assets/figma.png" } } }]
    }
  },
  {
    recordId: "proj-3",
    data: {
      Description: "EcoSphere — Real-Time ESG Dashboard & Gamification Platform",
      BannerLink: "https://github.com/Swapnil-Ghosh06",
      Color: "#059669",
      Cover: [{ thumbnails: { large: { url: "/assets/thoughtscovers.jpg" } } }]
    }
  },
  {
    recordId: "proj-4",
    data: {
      Description: "PersonaNet — 50-Agent Emergent Social Policy Simulator",
      BannerLink: "https://github.com/Swapnil-Ghosh06/PersonaNet_Final",
      Color: "#b91c1c",
      Cover: [{ thumbnails: { large: { url: "/assets/thoughtsvideo.jpg" } } }]
    }
  }
];

const pickExcept = (array, prev) => {
  const candidates = prev
    ? array.filter((item) => item.recordId !== prev.recordId)
    : array
  return candidates[Math.floor(Math.random() * candidates.length)]
}

const Banner = () => {
  const [isClient, setIsClient] = useState(false)
  const [currentSandwich, setCurrentSandwich] = useState(() => pickExcept(localSandwiches))

  useEffect(() => {
    setIsClient(true)
    const interval = setInterval(
      () => setCurrentSandwich((prev) => pickExcept(localSandwiches, prev)),
      4000
    )
    return () => clearInterval(interval)
  }, [])

  return (
    <div>
      {localSandwiches.map((item) => (
        <a
          key={item.recordId}
          className={cx("banner-space", {
            visible: isClient && item.recordId === currentSandwich.recordId,
          })}
          style={{ backgroundColor: item.data.Color }}
          href={item.data.BannerLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Tilt
            className="Tilt"
            tiltReverse={true}
            perspective={1800}
            scale={1.09}
            transitionSpeed={2000}
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
          >
            <div className="plastic"></div>
            <img
              src={item.data.Cover[0].thumbnails.large.url}
              alt={item.data.Description}
              className="Tilt-img"
            />
          </Tilt>

          <div className="banner-ring">
            <p>{item.data.Description}</p>
            <div className="banner-time-ring"></div>
          </div>
        </a>
      ))}
    </div>
  )
}

export default Banner