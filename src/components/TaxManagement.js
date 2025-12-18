import React, { useEffect, useState } from "react";
import TaxService from "../services/TaxService";

function TaxManagement() {

    const createEmptyTax = () => ({
        taxFormId: 0,
        formType: "",
        fillingDate: "",
        totalTaxAmount: "",
        userId: ""
    });

    const [taxes, setTaxes] = useState([]);
    const [selectedTax, setSelectedTax] = useState(createEmptyTax());

    useEffect(() => {
        loadTaxes();
    }, []);

    const loadTaxes = () => {
        TaxService.getAllTaxes()
            .then(data => setTaxes(data))
            .catch(err => console.error("Load error:", err));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSelectedTax({
            ...selectedTax,
            [name]:
                name === "totalTaxAmount" || name === "userId"
                    ? Number(value)
                    : value
        });
    };

    const addTax = (e) => {
        e.preventDefault();
        const { taxFormId, ...taxWithoutId } = selectedTax;

        TaxService.createTax(taxWithoutId)
            .then(createdTax => {
                setTaxes(prev => [...prev, createdTax]);
                setSelectedTax(createEmptyTax());
            })
            .catch(err => console.error("Add error:", err));
    };

    const updateTax = (e) => {
        e.preventDefault();

        TaxService.updateTax(selectedTax.taxFormId, selectedTax)
            .then(updated => {
                setTaxes(prev =>
                    prev.map(t =>
                        t.taxFormId === updated.taxFormId ? updated : t
                    )
                );
                setSelectedTax(createEmptyTax());
            })
            .catch(err => console.error("Update error:", err));
    };

    const deleteTax = (id) => {
        TaxService.deleteTax(id)
            .then(() => {
                setTaxes(prev => prev.filter(t => t.taxFormId !== id));
            })
            .catch(err => console.error("Delete error:", err));
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Tax Management</h2>

            <button style={styles.refreshBtn} onClick={loadTaxes}>
                Refresh
            </button>

            <div style={styles.card}>
                <h3>Tax Records</h3>
                <ul style={styles.list}>
                    {taxes.length === 0 ? (
                        <li style={styles.empty}>No records found</li>
                    ) : (
                        taxes.map(tax => (
                            <li key={tax.taxFormId} style={styles.listItem}>
                                <strong>{tax.formType}</strong> <br />
                                Date: {tax.fillingDate} <br />
                                Amount: ₹{tax.totalTaxAmount}

                                <div style={styles.actions}>
                                    <button
                                        style={styles.editBtn}
                                        onClick={() => setSelectedTax(tax)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        style={styles.deleteBtn}
                                        onClick={() => deleteTax(tax.taxFormId)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))
                    )}
                </ul>
            </div>

            <div style={styles.card}>
                <h3>{selectedTax.taxFormId === 0 ? "Add Tax" : "Update Tax"}</h3>

                <form
                    style={styles.form}
                    onSubmit={selectedTax.taxFormId === 0 ? addTax : updateTax}
                >
                    <input
                        style={styles.input}
                        name="formType"
                        placeholder="Form Type"
                        value={selectedTax.formType}
                        onChange={handleInputChange}
                    />
                    <input
                        style={styles.input}
                        type="date"
                        name="fillingDate"
                        value={selectedTax.fillingDate}
                        onChange={handleInputChange}
                    />
                    <input
                        style={styles.input}
                        type="number"
                        name="totalTaxAmount"
                        placeholder="Total Amount"
                        value={selectedTax.totalTaxAmount}
                        onChange={handleInputChange}
                    />
                    <input
                        style={styles.input}
                        type="number"
                        name="userId"
                        placeholder="User ID"
                        value={selectedTax.userId}
                        onChange={handleInputChange}
                    />

                    <button style={styles.submitBtn} type="submit">
                        {selectedTax.taxFormId === 0 ? "Add Tax" : "Update Tax"}
                    </button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: "900px",
        margin: "40px auto",
        fontFamily: "Segoe UI, Arial",
    },
    title: {
        textAlign: "center",
        marginBottom: "20px",
    },
    refreshBtn: {
        marginBottom: "15px",
        padding: "8px 14px",
        background: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
    },
    card: {
        background: "#f9f9f9",
        padding: "20px",
        borderRadius: "8px",
        marginBottom: "20px",
        border: "1px solid #ddd",
    },
    list: {
        listStyle: "none",
        padding: 0,
    },
    listItem: {
        background: "white",
        padding: "12px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        marginBottom: "10px",
    },
    actions: {
        marginTop: "8px",
    },
    editBtn: {
        marginRight: "8px",
        padding: "5px 10px",
        background: "#ffc107",
        border: "none",
        cursor: "pointer",
        borderRadius: "4px",
    },
    deleteBtn: {
        padding: "5px 10px",
        background: "#dc3545",
        color: "white",
        border: "none",
        cursor: "pointer",
        borderRadius: "4px",
    },
    empty: {
        color: "#888",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
    },
    input: {
        padding: "8px",
        borderRadius: "4px",
        border: "1px solid #aaa",
    },
    submitBtn: {
        width: "150px",
        padding: "10px",
        background: "#28a745",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        marginTop: "10px",
    },
};

export default TaxManagement;
