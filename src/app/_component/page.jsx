import { Button } from "@/components/ui/button";
const Movie = (props) => {
  const ImageUrl = props.ImageUrl;
  const name = props.name;

  return (
    <div className="flex">
      <div className="w-[350px] h-[200px] ">
        <img src={ImageUrl} className="w-[300px] h-[300px]" />
      </div>
      <div>{name}</div>
      <div>hiiiii</div>
    </div>
  );
};
export default Movie;
