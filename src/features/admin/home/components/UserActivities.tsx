import RetryWarning from "../../../../components/Warnings/RetryWarning";
import { useUserActivities } from "../hooks/useUserActivities";
import CustomCard from "./CustomCard";
import CustomCardSkeleton from "./CustomCardSkeleton";
import FilterOptions from "./FilterOptions";
import PaginationButtons from "./PaginationButtons";

const UserActivities = () => {
  const { data, error, isLoading, refetch, filters, setFilters,applyFilters, ...props } =
    useUserActivities();

  // Render Error, if any
  const renderError = error && (
    <RetryWarning
      title="Operation Failed!"
      description={error || "Failed to fetch user activities"}
      onRetry={refetch}
      isRetrying={isLoading}
    />
  );

  // Render data , if there is no errors
  const renderData =
    !error &&
    !isLoading &&
    data?.map((item, idx) => (
      <CustomCard key={idx} description={item?.time} title={item?.title} />
    ));

  // Render Loading skeleton
  const renderSkeleton =
    isLoading &&
    Array.from({ length: 4 }).map((_, i) => <CustomCardSkeleton key={i} />);

  return (
    <div className="p-[20px] md:px-[30px] pt-0">
      <div className="flex items-center gap-2  mb-[20px]">
        <p className="font-semibold text-lg md:text-xl">User Activities</p>
        <FilterOptions
          onApply={applyFilters}
          type="User Activities"
          filters={filters}
          setFilters={setFilters}
        />
      </div>

      {renderError}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[10px] ">
        {renderSkeleton}
        {renderData}
      </div>

      <PaginationButtons {...props} />
    </div>
  );
};

export default UserActivities;
