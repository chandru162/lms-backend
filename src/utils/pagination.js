import httpStatus from "http-status";
import { ApiError } from "./handler.js";

const paginate = async (model, filter = {}, options = {}) => {
  try {
    const page = Math.max(Number(options.page) || 1, 1);
    const limit = Math.max(Number(options.limit) || 10, 1);
    const sort = options.sort || { createdAt: -1 };

    const skip = (page - 1) * limit;

    const [results, totalResults] = await Promise.all([
      model.find(filter).sort(sort).skip(skip).limit(limit),
      model.countDocuments(filter),
    ]);

    return {
      results,
      page,
      limit,
      totalPages: Math.ceil(totalResults / limit),
      totalResults,
    };
  } catch (error) {
    console.error("Pagination Error:", error);
    return {
      results: [],
      page: 1,
      limit: 10,
      totalPages: 0,
      totalResults: 0,
    };

    // throw new ApiError(
    //   httpStatus.INTERNAL_SERVER_ERROR,
    //   error.message || "Failed to fetch paginated data.",
    // );
  }
};

export default paginate;
