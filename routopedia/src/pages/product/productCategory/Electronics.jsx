import ProductList from '../ProductList';
function Electronics() {
  return (
    <ProductList
      filterType={'electronics'}
      title={'Electronics'}
      description={'Latest tech, gadget and devices'}
    />
  );
}

export default Electronics;
