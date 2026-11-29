/** Snowy mountain silhouette that sits at the bottom of the Hero section */
export default function SnowyLandscape() {
  return (
    <div className="relative w-full pointer-events-none select-none" aria-hidden="true">
      {/* Far mountains — darkest */}
      <svg
        viewBox="0 0 1440 220"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height: 'clamp(80px, 14vw, 220px)' }}
      >
        <path
          d="M0,220 L0,160 L80,100 L160,140 L260,60 L360,110 L440,50 L540,100
             L620,30 L720,90 L800,20 L900,80 L980,10 L1080,70 L1160,30 L1260,80
             L1360,40 L1440,90 L1440,220 Z"
          fill="#0d1226"
          opacity="0.95"
        />
        {/* Snow caps far mountains */}
        <path
          d="M260,60 L290,78 L232,78 Z
             M440,50 L468,68 L412,68 Z
             M620,30 L650,52 L590,52 Z
             M800,20 L832,44 L768,44 Z
             M980,10 L1012,36 L948,36 Z
             M1160,30 L1188,50 L1132,50 Z"
          fill="#c8deff"
          opacity="0.5"
        />
      </svg>

      {/* Mid mountains — medium */}
      <svg
        viewBox="0 0 1440 160"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full block -mt-[clamp(40px,7vw,110px)]"
        style={{ height: 'clamp(55px, 10vw, 160px)' }}
      >
        <path
          d="M0,160 L0,120 L60,80 L140,110 L220,60 L300,95 L380,55 L460,88
             L560,40 L660,78 L740,50 L840,85 L920,45 L1020,78 L1100,50 L1200,82
             L1300,55 L1440,100 L1440,160 Z"
          fill="#0f1628"
          opacity="0.98"
        />
        {/* Snow caps mid */}
        <path
          d="M220,60 L248,78 L192,78 Z
             M380,55 L404,72 L356,72 Z
             M560,40 L588,60 L532,60 Z
             M740,50 L764,68 L716,68 Z
             M920,45 L946,64 L894,64 Z
             M1100,50 L1124,68 L1076,68 Z"
          fill="#d8eaff"
          opacity="0.55"
        />
      </svg>

      {/* Foreground snow ground */}
      <svg
        viewBox="0 0 1440 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full block -mt-[clamp(20px,4vw,55px)]"
        style={{ height: 'clamp(28px, 5vw, 80px)' }}
      >
        <path
          d="M0,80 L0,35 Q120,15 240,32 Q360,48 480,28 Q600,10 720,30
             Q840,48 960,22 Q1080,8 1200,28 Q1320,46 1440,30 L1440,80 Z"
          fill="#131929"
        />
        {/* Snow highlight on ground ridge */}
        <path
          d="M0,35 Q120,15 240,32 Q360,48 480,28 Q600,10 720,30
             Q840,48 960,22 Q1080,8 1200,28 Q1320,46 1440,30"
          stroke="#c8deff"
          strokeWidth="1.5"
          fill="none"
          opacity="0.35"
        />
      </svg>
    </div>
  )
}
