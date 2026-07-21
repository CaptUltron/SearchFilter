import React, { useState } from "react";
import Select from "react-select";
import { category } from "./utils/constant";
import useProducts from "./hooks/useProducts"
import "./Filter.css"

const DropdownFilter = (props) => {

    const [selectedValues, setSelectedValues] = useState(null);

    const {
        products,
        loading,
        error,
        clearProducts,
        getProductDetails,
    } = useProducts();

    const callClearAll = () => {
        setSelectedValues(null);
        clearProducts();
    }

    return (
        <>
            <div className="container py-5">
                <div className="row g-4">

                    {/* Filter Card */}
                    <div className="col-lg-4">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-header text-white" style={{ background: "#FF9D9D" }}>
                                <h5 className="mb-0">Filter Products</h5>
                            </div>

                            <div className="card-body">
                                <form>
                                    <div className="mb-4">
                                        <label
                                            htmlFor="items"
                                            className="form-label fw-semibold"
                                        >
                                            Category
                                        </label>

                                        <Select
                                            classNamePrefix="select"
                                            value={selectedValues}
                                            onChange={setSelectedValues}
                                            options={category}
                                        />
                                    </div>

                                    <div className="d-flex gap-2">
                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary w-50"
                                            onClick={callClearAll}
                                        >
                                            Clear All
                                        </button>

                                        <button
                                            type="button"
                                            className="btn w-50"
                                            style={{ background: "#FF9D9D", color: "#FFFFFF" }}
                                            onClick={() => getProductDetails(selectedValues)}
                                        >
                                            Filter
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Results Card */}
                    <div className="col-lg-8">
                        <div className="card shadow-sm border-0">
                            <div className="card-header">
                                <h5 className="mb-0" style={{ color: "#92003A" }}>Products</h5>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive">
                                    <table className="table table-hover table-striped align-middle mb-0">
                                        <thead className="table-light">
                                            <tr>
                                                <th style={{ width: "30%" }}>Title</th>
                                                <th>Description</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {loading ? (
                                                <tr>
                                                    <td colSpan={8}>Loading...</td>
                                                </tr>
                                            ) : error ? (
                                                <tr>
                                                    <td className="text-danger" colSpan={2}>
                                                        {error}
                                                    </td>
                                                </tr>
                                            ) : products?.length > 0 ? (
                                                products.map((product) => (
                                                    <tr key={product.id}>
                                                        <td className="fw-semibold">
                                                            {product.title}
                                                        </td>
                                                        <td>{product.description}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td
                                                        colSpan="2"
                                                        className="text-center py-5 text-muted"
                                                    >
                                                        No products found
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>

                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default DropdownFilter;