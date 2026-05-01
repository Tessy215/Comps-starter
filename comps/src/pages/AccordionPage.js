import Accordion from "../components/Accordion";

function AccordionPage () {
  const items = [
    {
      id: "asdasd",
      label: "Can I use React on a project?",
      content: "cygufuiifh"
    },
    {
      id: "asdasd1",
      label: "Can I use java on a project?",
      content: "yes on java"
    },
    {
      id: "asdasd2",
      label: "Can I use python on a project?",
      content: "yes on python"
    }
  ]
    return (
      <Accordion items={items}/>
    )
    
}

export default AccordionPage;