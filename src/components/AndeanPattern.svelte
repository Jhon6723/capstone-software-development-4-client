<script lang="ts">
  // Accepts an optional CSS class name for styling the SVG from outside the component
  export let className: string = "";
</script>

<svg
  class={className}
  viewBox="0 0 800 200"
  preserveAspectRatio="xMidYMid slice"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <!-- Andean-inspired scattered pattern -->
    <pattern id="andean-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
      
      <!-- Base background rectangle -->
      <rect width="80" height="80" fill="rgba(140, 59, 14, 0.05)" />

      <!-- Stepped rhombus motifs -->
      <polygon
        points="40,8 48,16 40,24 32,16"
        fill="rgba(242, 213, 160, 0.25)"
        stroke="rgba(242, 213, 160, 0.5)"
        stroke-width="0.8"
        transform="rotate(-10 40 16)"
      />
      <polygon
        points="15,40 23,48 15,56 7,48"
        fill="rgba(242, 213, 160, 0.18)"
        stroke="rgba(140, 59, 14, 0.4)"
        stroke-width="0.6"
        transform="rotate(12 15 48)"
      />
      <polygon
        points="65,55 73,63 65,71 57,63"
        fill="rgba(242, 213, 160, 0.15)"
        stroke="rgba(140, 59, 14, 0.4)"
        stroke-width="0.6"
        transform="rotate(-6 65 63)"
      />

      <!-- Stepped geometric line representing Andean mountains -->
      <path
        d="M5 70 L15 60 L25 70 L35 60 L45 70"
        fill="none"
        stroke="rgba(140, 59, 14, 0.3)"
        stroke-width="1"
      />

      <!-- Andean sun (Inti) symbol -->
      <circle
        cx="60"
        cy="20"
        r="4"
        fill="rgba(242, 213, 160, 0.25)"
        stroke="rgba(140, 59, 14, 0.4)"
        stroke-width="0.8"
      />
      <g stroke="rgba(242, 213, 160, 0.3)" stroke-width="0.8">
        <!-- Sun rays -->
        <line x1="60" y1="12" x2="60" y2="8" />
        <line x1="60" y1="28" x2="60" y2="32" />
        <line x1="52" y1="20" x2="48" y2="20" />
        <line x1="68" y1="20" x2="72" y2="20" />
        <line x1="55" y1="15" x2="51" y2="11" />
        <line x1="65" y1="15" x2="69" y2="11" />
      </g>

      <!-- Small mountain-like triangles -->
      <polygon
        points="20,75 25,65 30,75"
        fill="rgba(242, 213, 160, 0.2)"
        stroke="rgba(140, 59, 14, 0.3)"
        stroke-width="0.5"
      />
      <polygon
        points="55,65 60,55 65,65"
        fill="rgba(242, 213, 160, 0.15)"
        stroke="rgba(140, 59, 14, 0.3)"
        stroke-width="0.5"
      />

      <!-- Diagonal woven-like lines -->
      <path
        d="M0 0 L80 80 M-20 20 L60 100"
        stroke="rgba(242, 213, 160, 0.1)"
        stroke-width="0.6"
      />

      <!-- Small scattered decorative symbols -->
      <rect x="10" y="15" width="3" height="3" fill="rgba(140, 59, 14, 0.3)" />
      <circle cx="45" cy="65" r="1.5" fill="rgba(242, 213, 160, 0.4)" />
      <rect x="68" y="40" width="2" height="2" fill="rgba(242, 213, 160, 0.3)" />
      <path d="M25 25 L28 28 L25 31 L22 28 Z" fill="rgba(140, 59, 14, 0.3)" />
    </pattern>
  </defs>

  <!-- Apply the pattern as a background fill -->
  <rect width="800" height="200" fill="url(#andean-pattern)" />
</svg>
