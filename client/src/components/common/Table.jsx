import React from 'react';

const Table = ({ columns, data, actions, isLoading, emptyMessage = 'No data found' }) => {
    if (isLoading) {
        return <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>Loading data...</div>;
    }

    if (!data || data.length === 0) {
        return (
            <div style={{
                padding: '3rem',
                textAlign: 'center',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #eee',
                color: '#666'
            }}>
                {emptyMessage}
            </div>
        );
    }

    return (
        <div style={{ overflowX: 'auto', borderRadius: '8px', border: '1px solid #eee' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
                <thead style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #eee' }}>
                    <tr>
                        {columns.map((col, idx) => (
                            <th
                                key={idx}
                                style={{
                                    padding: '1rem',
                                    textAlign: col.align || 'left',
                                    fontWeight: '600',
                                    color: '#444',
                                    fontSize: '0.9rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.5px'
                                }}
                            >
                                {col.header}
                            </th>
                        ))}
                        {actions && <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIdx) => (
                        <tr key={row.id || rowIdx} style={{ borderBottom: '1px solid #eee', transition: 'background-color 0.2s' }}>
                            {columns.map((col, colIdx) => (
                                <td
                                    key={colIdx}
                                    style={{
                                        padding: '1rem',
                                        textAlign: col.align || 'left',
                                        color: '#333'
                                    }}
                                >
                                    {col.render ? col.render(row) : row[col.accessor]}
                                </td>
                            ))}
                            {actions && (
                                <td style={{ padding: '1rem', textAlign: 'right' }}>
                                    {actions(row)}
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
