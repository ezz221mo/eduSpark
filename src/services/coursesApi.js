import axios from "axios";

// const BASE_URL = "hhttps://evolve.techcrafter.dev/api/v1";

export const createCourse = async (courseData, token) => {
  try {
    const response = await axios.post(
      `https://evolve.techcrafter.dev/api/v1/courses`,
      courseData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};


export const getCourses = async (params, token) => {
  try {
    const response = await axios.get(`https://evolve.techcrafter.dev/api/v1/courses`, {
      params: {
        page: params?.page || 1,
        page_size: params?.page_size || 20,
        is_published: params?.is_published,
        instructor_id: params?.instructor_id,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};