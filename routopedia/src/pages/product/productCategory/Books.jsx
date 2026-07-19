import ProductList from '../ProductList';
function Books() {
  return (
    <ProductList
      filterType={'books'}
      title={'Books'}
      description={'Electronic and programming book'}
    />
  );
}

export default Books;
