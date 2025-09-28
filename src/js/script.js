// Add your javascript here
const allElements = document.querySelectorAll(".accordion");
const multipleCheckbox = document.getElementById("multiselect");

function error() {
  if (!allElements.length) {
    console.log("Error: No accordion elements found.");
  }
}

function getAccordionContent(element) {
  const titleSection = element.querySelector(".title-section");
  const contentSection = element.querySelector(".description");
  const expandIcon = element.querySelector(".expand-icon");
  const collapseIcon = element.querySelector(".collapse-icon");

  return {
    titleSection,
    contentSection,
    expandIcon,
    collapseIcon,
  };
}

function showContent(contentSection, expandIcon, collapseIcon) {
  if (!contentSection || !expandIcon || !collapseIcon) {
    console.log(
      "Content Section: " + { contentSection },
      "Expand Icon: " + { expandIcon },
      "Collapse Icon: " + { collapseIcon },
    );
    return;
  }

  contentSection.style.display = "block";
  expandIcon.style.display = "none";
  collapseIcon.style.display = "inline-block";
}

function hideContent(contentSection, expandIcon, collapseIcon) {
  if (!contentSection || !expandIcon || !collapseIcon) {
    console.log(
      "Content Section: " + { contentSection },
      "Expand Icon: " + { expandIcon },
      "Collapse Icon: " + { collapseIcon },
    );
    return;
  }

  contentSection.style.display = "none";
  expandIcon.style.display = "inline-block";
  collapseIcon.style.display = "none";
}

function toggleAccordion(element) {
  const { titleSection, contentSection, expandIcon, collapseIcon } =
    getAccordionContent(element);

  if (!titleSection || !contentSection || !expandIcon || !collapseIcon) {
    console.log(
      "Title Section: " + { titleSection },
      "Content Section: " + { contentSection },
      "Expand Icon: " + { expandIcon },
      "Collapse Icon: " + { collapseIcon },
    );
    return;
  }

  titleSection.addEventListener("click", () => {
    const isContentVisible = contentSection.style.display === "block";

    if (isContentVisible) {
      hideContent(contentSection, expandIcon, collapseIcon);
    } else {
      if (!multipleCheckbox.checked) {
        allElements.forEach((acc) => {
          const {
            contentSection: otherContent,
            expandIcon: otherExpand,
            collapseIcon: otherCollapse,
          } = getAccordionContent(acc);
          hideContent(otherContent, otherExpand, otherCollapse);
        });
      }
      showContent(contentSection, expandIcon, collapseIcon);
    }
  });
}

function initializeAccordions() {
  if (!allElements.length) {
    error();
    return;
  }

  allElements.forEach((element, index) => {
    const { contentSection, expandIcon, collapseIcon } =
      getAccordionContent(element);
    if (index !== 0) {
      hideContent(contentSection, expandIcon, collapseIcon);
    }
    toggleAccordion(element);
  });
}

initializeAccordions();