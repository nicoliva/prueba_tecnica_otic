import { useState } from "react";
import { Grid } from "@mui/material";
import { useObtainProductsQuery, useObtainCategoryQuery } from "../../../redux/rtk/demo_api";
import TabHeader from "../../../components/tab/TabHeader";
import ProductTable from "../../components/index_page/table/Products";
import CategoryTable from "../../components/index_page/table/Categories";

const Page = () => {
  const { data: products = [], isLoading: isLoadingProducts } = useObtainProductsQuery();
  const { data: categories = [], isLoading: isLoadingCategories } =  useObtainCategoryQuery();
  const [current_tab, set_current_tab] = useState(0);

  const tabs = ["Productos", "Categorias"];
  const handle_change_tab = (_, tab) => set_current_tab(tab);

  return (
    <Grid container alignItems="center" direction="column" mt={5} mb={5} gap={5}>
      <TabHeader current_tab={current_tab} handle_change_tab={handle_change_tab} tabs={tabs} />
      {current_tab === 0 && !isLoadingProducts && <ProductTable products={products} />}
      {current_tab === 1 && !isLoadingCategories && <CategoryTable categories ={categories } />}
    </Grid>
  );
};

export default Page;