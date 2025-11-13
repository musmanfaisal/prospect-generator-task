import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useSearch } from '../../contexts/search-context';
import Loading from './loading';
import Error from './error';

interface FormValues {
  search: string;
}

const validationSchema = Yup.object({
  search: Yup.string().required('Search query is required'),
});

const Homepage: React.FC = () => {
  const navigate = useNavigate();
  const { loading, error, results, searchWithAI, clearError } = useSearch();
  const initialValues: FormValues = {
    search: '',
  };

  useEffect(() => {
    if (results && results.length > 0) {
      navigate('/search-results');
    }
  }, [results, navigate]);

  const handleSubmit = async (values: FormValues) => {
    await searchWithAI(values.search);
  };

  const handleRetry = () => {
    clearError();
  };

  return (
    <>
      {loading && <Loading />}
      {error && <Error message={error} onRetry={handleRetry} />}
      <div className="min-h-screen bg-black flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
      <div className="w-full sm:w-[90%] lg:w-[70%]">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors, touched }) => (
            <Form className="flex flex-col gap-6">
              <div>
                <Field
                  as="textarea"
                  name="search"
                  placeholder="Please enter your search for example Founders of logistics companies that exited in the past five years"
                  className={`w-full px-6 py-4 text-lg bg-gray-900 text-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none placeholder:text-gray-500 ${
                    errors.search && touched.search
                      ? 'border-red-500'
                      : 'border-gray-700'
                  }`}
                  rows={8}
                  data-testid="search-input"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto self-end px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm flex items-center gap-2"
                data-testid="search-button"
              >
                <span>Search with AI</span>
                <svg
                  className="w-4 h-4 animate-sparkle"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2L15.09 8.26L22 9L15.09 9.74L12 16L8.91 9.74L2 9L8.91 8.26L12 2Z" />
                </svg>
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
    </>
  );
};

export default Homepage;

