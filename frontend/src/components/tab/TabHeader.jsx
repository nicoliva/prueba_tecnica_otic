import { Tab, Tabs } from "@mui/material";

const TabWrapper = ({ current_tab, handle_change_tab, tabs }) => {
  return (
    <Tabs value={current_tab} onChange={handle_change_tab}>
      {tabs.map((tab) => (
        <Tab key={tab} label={tab} />
      ))}
    </Tabs>
  );
};

export default TabWrapper;
