export function ComplianceArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="SME Compliance and Scoring Platform system architecture diagram"
      className="h-full w-full bg-[#F8FAFC]"
    >
      {/* Subtle grid background */}
      <defs>
        <pattern id="comp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E7EB" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="url(#comp-grid)" />

      {/* Top label */}
      <text x="36" y="42" fill="#0F766E" fontSize="11" fontWeight="600" letterSpacing="1.4" fontFamily="Inter, system-ui, sans-serif">
        SYSTEM ARCHITECTURE · MULTI-SERVICE COMPLIANCE
      </text>

      {/* Client / Frontend */}
      <rect x="36" y="136" width="136" height="128" rx="10" fill="#FFFFFF" stroke="#111827" strokeWidth="1.5" />
      <text x="54" y="166" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        CLIENT APP
      </text>
      <text x="54" y="192" fill="#111827" fontSize="16" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Next.js UI
      </text>
      <text x="54" y="216" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        Document intake
      </text>
      <text x="54" y="234" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        &amp; live scoring view
      </text>

      {/* Connector 1 */}
      <path d="M172 200 H226" stroke="#0F766E" strokeWidth="1.75" />
      <polygon points="224,195 234,200 224,205" fill="#0F766E" />

      {/* Middle Layer: Identity + APIs */}
      <rect x="236" y="76" width="168" height="72" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <text x="254" y="102" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        IDENTITY &amp; RBAC
      </text>
      <text x="254" y="126" fill="#111827" fontSize="14.5" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Keycloak OIDC
      </text>

      <rect x="236" y="164" width="168" height="72" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
      <text x="254" y="190" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        WORKFLOW API
      </text>
      <text x="254" y="214" fill="#111827" fontSize="14.5" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        NestJS Service
      </text>

      <rect x="236" y="252" width="168" height="72" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <text x="254" y="278" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        SCORING ENGINE
      </text>
      <text x="254" y="302" fill="#111827" fontSize="14.5" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        FastAPI Worker
      </text>

      {/* Vertical links between middle boxes */}
      <path d="M320 148 V164" stroke="#9CA3AF" strokeWidth="1.25" strokeDasharray="3 3" />
      <path d="M320 236 V252" stroke="#9CA3AF" strokeWidth="1.25" strokeDasharray="3 3" />

      {/* Connector 2 */}
      <path d="M404 200 H458" stroke="#0F766E" strokeWidth="1.75" />
      <polygon points="456,195 466,200 456,205" fill="#0F766E" />

      {/* Data & Cloud */}
      <rect x="468" y="116" width="136" height="76" rx="10" fill="#111827" />
      <text x="486" y="144" fill="#5EEAD4" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        PERSISTENCE
      </text>
      <text x="486" y="168" fill="#FFFFFF" fontSize="14.5" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        PostgreSQL
      </text>

      <rect x="468" y="210" width="136" height="76" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <text x="486" y="238" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        HOSTING
      </text>
      <text x="486" y="262" fill="#111827" fontSize="14.5" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        AWS EC2 / S3
      </text>

      {/* Bottom caption */}
      <text x="36" y="366" fill="#6B7280" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
        Domain-separated services · Dockerized CI/CD across staging &amp; production
      </text>
    </svg>
  );
}

export function CloudPipelineDiagram() {
  return (
    <svg
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Cloud Infrastructure and CI/CD deployment pipeline diagram"
      className="h-full w-full bg-[#F8FAFC]"
    >
      <defs>
        <pattern id="cloud-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E7EB" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="url(#cloud-grid)" />

      <text x="36" y="42" fill="#0F766E" fontSize="11" fontWeight="600" letterSpacing="1.4" fontFamily="Inter, system-ui, sans-serif">
        RELEASE PIPELINE · STAGED INFRASTRUCTURE
      </text>

      {/* Step 1: Git Push */}
      <rect x="36" y="138" width="126" height="118" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <text x="52" y="166" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        01 SOURCE
      </text>
      <text x="52" y="192" fill="#111827" fontSize="15" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        GitHub PR
      </text>
      <text x="52" y="216" fill="#4B5563" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
        Branch checks
      </text>
      <text x="52" y="233" fill="#4B5563" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
        &amp; secrets gate
      </text>

      <path d="M162 197 H192" stroke="#0F766E" strokeWidth="1.75" />
      <polygon points="190,192 200,197 190,202" fill="#0F766E" />

      {/* Step 2: CI Build */}
      <rect x="202" y="138" width="126" height="118" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
      <text x="218" y="166" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        02 BUILD
      </text>
      <text x="218" y="192" fill="#111827" fontSize="15" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Docker &amp; CI
      </text>
      <text x="218" y="216" fill="#4B5563" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
        Lint, typecheck,
      </text>
      <text x="218" y="233" fill="#4B5563" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
        image build
      </text>

      <path d="M328 197 H358" stroke="#0F766E" strokeWidth="1.75" />
      <polygon points="356,192 366,197 356,202" fill="#0F766E" />

      {/* Step 3: Staging */}
      <rect x="368" y="94" width="236" height="92" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <text x="386" y="122" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        03 STAGING &amp; PREVIEW
      </text>
      <text x="386" y="148" fill="#111827" fontSize="15" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Nginx / Vercel Preview
      </text>
      <text x="386" y="170" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        Automated smoke &amp; layout verification
      </text>

      {/* Step 4: Production */}
      <rect x="368" y="206" width="236" height="92" rx="10" fill="#111827" />
      <text x="386" y="234" fill="#5EEAD4" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        04 PRODUCTION
      </text>
      <text x="386" y="260" fill="#FFFFFF" fontSize="15" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        EC2 + TLS + Rollback
      </text>
      <text x="386" y="282" fill="#D1D5DB" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        Zero-surprise repeatable releases
      </text>

      {/* Vertical arrow from staging to prod */}
      <path d="M486 186 V206" stroke="#0F766E" strokeWidth="1.5" />

      <text x="36" y="366" fill="#6B7280" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
        GitHub Actions · Docker Compose · Nginx Reverse Proxy · Managed Secrets
      </text>
    </svg>
  );
}

export function LmsArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Coding and Robotics Learning Platform curriculum and role flow diagram"
      className="h-full w-full bg-[#F8FAFC]"
    >
      <defs>
        <pattern id="lms-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E7EB" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="url(#lms-grid)" />

      <text x="36" y="42" fill="#0F766E" fontSize="11" fontWeight="600" letterSpacing="1.4" fontFamily="Inter, system-ui, sans-serif">
        LEARNING ARCHITECTURE · PHASED PROGRESSION
      </text>

      {/* Curriculum Phases */}
      <rect x="36" y="78" width="176" height="244" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <text x="54" y="106" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        CURRICULUM PHASES
      </text>

      <rect x="54" y="126" width="140" height="46" rx="6" fill="#F8FAFC" stroke="#E5E7EB" />
      <text x="68" y="154" fill="#111827" fontSize="12.5" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Phase 1 · Foundations
      </text>

      <rect x="54" y="186" width="140" height="46" rx="6" fill="#F8FAFC" stroke="#0F766E" />
      <text x="68" y="214" fill="#111827" fontSize="12.5" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Phase 2 · Logic &amp; Code
      </text>

      <rect x="54" y="246" width="140" height="46" rx="6" fill="#F8FAFC" stroke="#E5E7EB" />
      <text x="68" y="274" fill="#111827" fontSize="12.5" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Phase 3 · Robotics
      </text>

      {/* Connector */}
      <path d="M212 200 H252" stroke="#0F766E" strokeWidth="1.75" />
      <polygon points="250,195 260,200 250,205" fill="#0F766E" />

      {/* Role-based Access */}
      <rect x="262" y="114" width="160" height="172" rx="10" fill="#111827" />
      <text x="280" y="144" fill="#5EEAD4" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        ROLE WORKFLOWS
      </text>
      <text x="280" y="176" fill="#FFFFFF" fontSize="13.5" fontWeight="500" fontFamily="Inter, system-ui, sans-serif">
        • Student Portal
      </text>
      <text x="280" y="206" fill="#FFFFFF" fontSize="13.5" fontWeight="500" fontFamily="Inter, system-ui, sans-serif">
        • Instructor Review
      </text>
      <text x="280" y="236" fill="#FFFFFF" fontSize="13.5" fontWeight="500" fontFamily="Inter, system-ui, sans-serif">
        • Admin Cohorts
      </text>

      {/* Connector */}
      <path d="M422 200 H462" stroke="#0F766E" strokeWidth="1.75" />
      <polygon points="460,195 470,200 460,205" fill="#0F766E" />

      {/* Outcomes */}
      <rect x="472" y="128" width="132" height="144" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
      <text x="488" y="156" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        PROGRESSION
      </text>
      <text x="488" y="184" fill="#111827" fontSize="14" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Tutor LMS
      </text>
      <text x="488" y="208" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        Enrollment, quizzes
      </text>
      <text x="488" y="226" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        &amp; milestone gates
      </text>

      <text x="36" y="366" fill="#6B7280" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
        WordPress · Tutor LMS · Structured Phase Mapping · School Operations
      </text>
    </svg>
  );
}

export function GradeLoomArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="GradeLoom AI-assisted grading pipeline diagram"
      className="h-full w-full bg-[#F8FAFC]"
    >
      <defs>
        <pattern id="gradeloom-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E5E7EB" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="url(#gradeloom-grid)" />

      <text x="36" y="42" fill="#0F766E" fontSize="11" fontWeight="600" letterSpacing="1.4" fontFamily="Inter, system-ui, sans-serif">
        AI GRADING PIPELINE · DATA-DRIVEN RUBRICS
      </text>

      {/* Step 1: Ingest */}
      <rect x="36" y="100" width="156" height="128" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <text x="54" y="128" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        01 INGEST
      </text>
      <text x="54" y="154" fill="#111827" fontSize="15" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Submissions
      </text>
      <text x="54" y="178" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        PDF, DOCX, PPTX
      </text>
      <text x="54" y="196" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        &amp; batch ZIP upload
      </text>

      <path d="M192 164 H230" stroke="#0F766E" strokeWidth="1.75" />
      <polygon points="228,159 238,164 228,169" fill="#0F766E" />

      {/* Step 2: Evaluate */}
      <rect x="240" y="100" width="160" height="128" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
      <text x="258" y="128" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        02 EVALUATE
      </text>
      <text x="258" y="154" fill="#111827" fontSize="15" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Rubric Engine
      </text>
      <text x="258" y="178" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        OpenAI + Zod schema
      </text>
      <text x="258" y="196" fill="#4B5563" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        clamped rubric scoring
      </text>

      <path d="M400 164 H438" stroke="#0F766E" strokeWidth="1.75" />
      <polygon points="436,159 446,164 436,169" fill="#0F766E" />

      {/* Step 3: Review */}
      <rect x="448" y="100" width="156" height="128" rx="10" fill="#111827" />
      <text x="466" y="128" fill="#5EEAD4" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        03 REVIEW
      </text>
      <text x="466" y="154" fill="#FFFFFF" fontSize="15" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">
        Educator Desk
      </text>
      <text x="466" y="178" fill="#D1D5DB" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        Adjust marks, feedback
      </text>
      <text x="466" y="196" fill="#D1D5DB" fontSize="11.5" fontFamily="Inter, system-ui, sans-serif">
        &amp; CSV results export
      </text>

      {/* Persistence Bar */}
      <rect x="36" y="256" width="568" height="62" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.5" />
      <text x="54" y="282" fill="#0F766E" fontSize="10" fontWeight="600" letterSpacing="1" fontFamily="Inter, system-ui, sans-serif">
        DATA LAYER · CONFIGURABLE ASSESSMENTS
      </text>
      <text x="54" y="303" fill="#111827" fontSize="13" fontWeight="500" fontFamily="Inter, system-ui, sans-serif">
        PostgreSQL 17 · Prisma 7 · Rubrics, Required Topics &amp; Audit Trail
      </text>

      {/* Vertical links to data layer */}
      <path d="M114 228 V256" stroke="#9CA3AF" strokeWidth="1.25" strokeDasharray="3 3" />
      <path d="M320 228 V256" stroke="#9CA3AF" strokeWidth="1.25" strokeDasharray="3 3" />
      <path d="M526 228 V256" stroke="#9CA3AF" strokeWidth="1.25" strokeDasharray="3 3" />

      <text x="36" y="366" fill="#6B7280" fontSize="11" fontFamily="Inter, system-ui, sans-serif">
        Next.js 16 · Prisma 7 · PostgreSQL · OpenAI SDK · Zod · JWT Auth
      </text>
    </svg>
  );
}
