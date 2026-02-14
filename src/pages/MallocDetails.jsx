import ProjectGallery from "../components/ProjectGallery";

import general from "../assets/Malloc/general.png";
import alignment from "../assets/Malloc/alignment.png";
import coalesce from "../assets/Malloc/coalesce.png";
import split from "../assets/Malloc/splitting.png";

import diagram from "../assets/Malloc/diagram.png";

function MallocDetails() {
  const images = [
    { src: general, alt: "General tests", caption: "General allocator tests" },
    {
      src: alignment,
      alt: "Alignment verification",
      caption: "16-byte alignment checks",
    },
    {
      src: split,
      alt: "Split blocks test",
      caption: "Block splitting behavior",
    },
    {
      src: coalesce,
      alt: "Coalesce blocks test",
      caption: "Coalescing adjacent free blocks",
    },
  ];

  return (
    <>
      <div className="project-title-row mb-4">
        <h1> Memory Allocator</h1>
        <span className="project-date">
          <i className="bi bi-calendar-event"></i> Summer 2025
        </span>
      </div>
      <div className="project-details">
        <p>
          This project involved engineering a custom dynamic memory allocator in
          C to replicate the core functionality of <code>malloc</code> and
          <code>free</code> at the systems level. The goal was to gain a deeper
          understanding of how memory management works internally within
          low-level runtime environments.
        </p>

        <img className="project-image2" src={diagram} />

        <p>
          I implemented free-list management using pointer arithmetic to
          efficiently track available heap blocks and support dynamic allocation
          requests. The allocator was designed to handle splitting larger blocks
          when allocating smaller requests, improving space utilization.
        </p>

        <p>
          To reduce fragmentation and enhance performance over time, I also
          implemented block coalescing, allowing adjacent free blocks to merge
          back together after deallocation. This helped maintain larger
          contiguous regions of free memory during repeated allocations and
          frees.
        </p>

        <p>
          All returned allocations enforce 16-byte alignment, ensuring
          compliance with modern ABI requirements and supporting efficient
          aligned memory access.
        </p>

        <p>
          Throughout development, I used GDB extensively to debug low-level heap
          behavior and validate correctness through functional testing and
          edge-case scenarios. This project strengthened my understanding of
          memory systems, pointer-level programming, and debugging at the
          operating-system level.
        </p>
      </div>

      <ProjectGallery images={images} />
    </>
  );
}

export default MallocDetails;
