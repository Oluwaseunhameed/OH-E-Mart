const AutoSlider = ({
  NavigationComponent = null,
  navProps = {},
  SlideContent = null,
  data = [],
}) => {

  // const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % data.length);
  // const prevSlide = () =>
    // setCurrentSlide((prev) => (prev - 1 + data.length) % data.length);

  // useEffect(() => {
  //   if (data.length > 0) {
  //     const interval = setInterval(nextSlide, 5000);
  //     return () => clearInterval(interval);
  //   }
  // }, [data]);

  if (data.length === 0) {
    return <p>No data available for the slider.</p>;
  }

  return (
    <>
      {/* Dynamically render NavigationComponent */}
      {NavigationComponent && (
        <NavigationComponent {...navProps} />
      )}
      <div className="flex items-center justify-center p-6 rounded-lg">
        {SlideContent && <SlideContent vendors={data} />}
      </div>
    </>
  );
};

export default AutoSlider;
