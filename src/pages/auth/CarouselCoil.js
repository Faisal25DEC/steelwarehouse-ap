import PropTypes from 'prop-types';
import Slider from 'react-slick';
import { useRef } from 'react';
// @mui
import { useTheme, styled } from '@mui/material/styles';
import { Box } from '@mui/material';
// components
import Image from '../../components/Image';
import { CarouselDots, CarouselArrows } from '../../components/carousel';


// ----------------------------------------------------------------------

const RootStyle = styled(Box)(({ theme }) => ({
  position: 'relative',
  '& .slick-list': {
    boxShadow: theme.customShadows.z16,
    borderRadius: Number(theme.shape.borderRadius) * 2,
  },
}));

// ----------------------------------------------------------------------

export default function CarouselCoil() {
  const theme = useTheme();
  const _carouselsExample = [ {
    id :1,
    title: "Image1",
    image: "https://scontent.fblr19-1.fna.fbcdn.net/v/t1.18169-9/944846_941460645949242_4610198442434508053_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=8bfeb9&_nc_ohc=IaHYgBfQ3b8AX86f5Li&_nc_ht=scontent.fblr19-1.fna&oh=00_AT_GOMvr7MydvT_1BrLbuPkOhdAqZG-TlEusMFEL4jqdYQ&oe=630EB499",
},
  {
    id: 2,
    title: "Image2",
    image: "https://scontent.fblr19-1.fna.fbcdn.net/v/t1.18169-9/13133176_970312136397426_841132237719364455_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=9267fe&_nc_ohc=Wd6W8k3L_HwAX80e9Hn&_nc_ht=scontent.fblr19-1.fna&oh=00_AT-m1chczUYl13YGYPJCkb8FUSCjC-VWOUgOep_8Jlqttw&oe=630EF5AF",
  },
  {
    id: 3,
    title: "Image3",
    image: "https://scontent.fblr19-1.fna.fbcdn.net/v/t31.18172-8/1015591_445039942257984_1566453000_o.jpg?_nc_cat=101&ccb=1-7&_nc_sid=e3f864&_nc_ohc=xZTwtNsBzqMAX-ozTHp&_nc_ht=scontent.fblr19-1.fna&oh=00_AT-y84k47lNw6U-y6DxvZsoQGxfkYEYuGIf2sSyVHZwDXA&oe=630DC307",
  }
]

  const carouselRef = useRef(null);

  const settings = {
    dots: true,
    arrows: false,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    rtl: Boolean(theme.direction === 'rtl'),
    ...CarouselDots({
      rounded: true,
      sx: { mt: 3 },
    }),
  };

  const handlePrevious = () => {
    carouselRef.current?.slickPrev();
  };

  const handleNext = () => {
    carouselRef.current?.slickNext();
  };

  return (
    <RootStyle>
      <CarouselArrows
        filled
        onNext={handleNext}
        onPrevious={handlePrevious}
        sx={{
          '& .arrow': {
            '&.left': { left: 16 },
            '&.right': { right: 16 },
          },
        }}
      >
        <Slider ref={carouselRef} {...settings}>
          {_carouselsExample.map((item) => (
            <CarouselItem key={item.id} item={item} />
          ))}
        </Slider>
      </CarouselArrows>
    </RootStyle>
  );
}

// ----------------------------------------------------------------------

CarouselItem.propTypes = {
  item: PropTypes.shape({
    image: PropTypes.string,
    title: PropTypes.string,
  }),
};

function CarouselItem({ item }) {
  const { image, title } = item;
  return <Image alt={title} src={image} ratio="1/1" />;
}
