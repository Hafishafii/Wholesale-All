import RetryWarning from "../../../../components/Warnings/RetryWarning";
import { useOrderRequests } from "../hooks/useOrderRequests";
import CustomCard from "./CustomCard";
import CustomCardSkeleton from "./CustomCardSkeleton";
import FilterOptions from "./FilterOptions";
import PaginationButtons from "./PaginationButtons";

const OrderRequests = () => {
  const { data, error, isLoading, refetch, filters, setFilters,applyFilters, ...props } =
    useOrderRequests();

  // Render Error, if any
  const renderError = error && (
    <RetryWarning
      title="Operation Failed!"
      description={error || "Failed to fetch order request"}
      onRetry={refetch}
      isRetrying={isLoading}
    />
  );

  // Render data , if there is no errors
  const renderData =
    !error &&
    !isLoading &&
    data?.map((item, idx) => (
      <CustomCard
        key={idx}
        description={item?.description}
        title={item?.title}
      />
    ));

  // Render Loading skeleton
  const renderSkeleton =
    isLoading &&
    Array.from({ length: 4 }).map((_, i) => <CustomCardSkeleton key={i} />);

  return (
    <div className="p-[20px] pt-0 md:px-[30px]">

      <div className="flex items-center gap-2  mb-[20px]">
        <p className="font-semibold text-lg md:text-xl">Custom Order Request</p>
        <FilterOptions onApply={applyFilters} type="Order Request" filters={filters} setFilters={setFilters} />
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

export default OrderRequests;
