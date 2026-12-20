import React from 'react';
import { Inbox } from 'lucide-react';

export default function Table({ columns, data, actions, isLoading, emptyMessage = 'No data found' }) {
    if (isLoading) {
        return <div className="table-state" role="status"><span className="ui-spinner" aria-hidden="true" /> Loading data…</div>;
    }

    if (!data?.length) {
        return <div className="table-state"><Inbox size={26} strokeWidth={1.5} aria-hidden="true" />{emptyMessage}</div>;
    }

    return (
        <div className="table-frame" tabIndex={0} role="region" aria-label="Records table">
            <table className="data-table">
                <thead>
                    <tr>
                        {columns.map(col => (
                            <th scope="col" key={col.header} style={{ textAlign: col.align || 'left' }}>{col.header}</th>
                        ))}
                        {actions && <th scope="col" className="table-actions">Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={row.id || index}>
                            {columns.map(col => (
                                <td key={col.header} style={{ textAlign: col.align || 'left' }}>{col.render ? col.render(row) : row[col.accessor]}</td>
                            ))}
                            {actions && <td className="table-actions">{actions(row)}</td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
