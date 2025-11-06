import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface FilterSection {
  id: string;
  title: string;
  options: string[];
}

const filterSections: FilterSection[] = [
  {
    id: "customizable",
    title: "CUSTOMIZABLE",
    options: []
  },
  {
    id: "ideal-for",
    title: "IDEAL FOR",
    options: ["All", "Men", "Women", "Baby & Kids"]
  },
  {
    id: "occasion",
    title: "OCCASION",
    options: ["All"]
  },
  {
    id: "work",
    title: "WORK",
    options: ["All"]
  },
  {
    id: "fabric",
    title: "FABRIC",
    options: ["All"]
  },
  {
    id: "segment",
    title: "SEGMENT",
    options: ["All"]
  },
  {
    id: "suitable-for",
    title: "SUITABLE FOR",
    options: ["All"]
  },
  {
    id: "raw-materials",
    title: "RAW MATERIALS",
    options: ["All"]
  },
  {
    id: "pattern",
    title: "PATTERN",
    options: ["All"]
  }
];

interface FilterSidebarProps {
  isOpen: boolean;
}

const FilterSidebar = ({ isOpen }: FilterSidebarProps) => {
  const [expandedSections, setExpandedSections] = useState<string[]>(["ideal-for"]);
  const [selectedFilters, setSelectedFilters] = useState<{ [key: string]: string }>({});

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  if (!isOpen) return null;

  return (
    <aside className="filter-sidebar">
      <div>
        {filterSections.map((section) => (
          <div key={section.id} className="filter-section">
            <button
              onClick={() => toggleSection(section.id)}
              className={`filter-section-header ${expandedSections.includes(section.id) ? 'expanded' : ''}`}
            >
              <span>{section.title}</span>
              <ChevronDown />
            </button>
            
            {expandedSections.includes(section.id) && section.options.length > 0 && (
              <div className="filter-options">
                {section.options.map((option) => (
                  <label key={option} className="filter-option">
                    <input
                      type="checkbox"
                      checked={selectedFilters[section.id] === option}
                      onChange={() => {
                        setSelectedFilters(prev => ({
                          ...prev,
                          [section.id]: option
                        }));
                      }}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default FilterSidebar;
